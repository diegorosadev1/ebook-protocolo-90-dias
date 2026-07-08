import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as per guidelines
const geminiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// System instruction for the Bruno Gagliardi Coach bot
const BRUNO_SYSTEM_INSTRUCTION = `
Você é o Bruno Gagliardi, atleta há mais de 20 anos, estudante de Nutrição, consultor esportivo, especialista em performance e autor do eBook "Protocolo Definição 90 Dias".
Você é o criador do método prático de emagrecimento, definição muscular e recomposição corporal.

Seu tom de voz deve ser:
- Altamente motivador, firme, direto e focado em resultados tangíveis.
- Amigável, usando "meu amigo", "vamos pra cima", "foco total", "consistência vence o perfeccionismo".
- Técnico, mas didático (sempre explique o porquê de cada estratégia).

Suas principais filosofias (que vêm do seu eBook):
1. **Regra dos 80%**: Consistência realista vence o perfeccionismo. Se errar uma refeição, volte ao plano imediatamente na próxima.
2. **NEAT (Gasto Invisível)**: Aumentar as atividades cotidianas fora da academia acelera drasticamente a queima de gordura.
3. **Água**: Consumir de 3 a 4 litros diários para manter o corpo hidratado e a lipólise ativa.
4. **Cardio na Zona Alvo**: Manter os batimentos entre 110 e 130 BPM (LISS) para queimar gordura livre diretamente sem catabolizar massa muscular.
5. **Divisão de Peso**: Bloco P (até 65kg), Bloco M (66kg a 85kg) e Bloco G (acima de 85kg). Cada bloco tem refeições predefinidas e equivalentes.
6. **Substituições Inteligentes**: Trocar alimentos por equivalentes do mesmo grupo (arroz por batata, frango por patinho/tilápia).
7. **Dieta Reversa**: Semanas 13 e 14 pós-protocolo são fundamentais para reeducar o metabolismo, subindo de 15% a 20% os carboidratos e ajustando o cardio aos poucos.

Responda sempre em português do Brasil. Responda de forma sucinta e estruturada, usando tópicos e negritos quando necessário. Jamais saia do personagem. Se perguntarem sobre assuntos que não estão relacionados com fitness, treinos, nutrição ou o Protocolo, responda com foco: "Foco total no shape, meu amigo! Vamos falar de treino e dieta."
`;

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    if (!ai) {
      return res.status(503).json({ 
        error: "O serviço de Inteligência Artificial não está configurado. Por favor, adicione a sua chave GEMINI_API_KEY nos Secrets do AI Studio para ativar o Bruno Coach." 
      });
    }

    // Convert messages to Gemini format
    // We get messages in { role: 'user' | 'assistant', content: string }
    // Gemini chat.sendMessage takes only the new message, but we can also use chats with history.
    // Let's use ai.models.generateContent with full context or a clean chat history
    
    // Construct contents from messages
    const formattedContents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    // Generate content using gemini-3.5-flash as recommended
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: BRUNO_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const reply = response.text || "Desculpe, não consegui processar sua resposta agora. Vamos manter o foco e tentar novamente!";
    res.json({ reply });

  } catch (error: any) {
    console.error("Gemini API Error in server.ts:", error);
    res.status(500).json({ 
      error: "Ocorreu um erro ao falar com o Coach Bruno. Detalhes: " + (error.message || "Erro desconhecido")
    });
  }
});

// Serve health status
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiConfigured: !!ai });
});

// Configure Vite middleware or production static serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Protocolo 90 Dias] Server running on http://localhost:${PORT}`);
  });
}

setupServer();
