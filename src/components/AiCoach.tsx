import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Loader2, Dumbbell, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AiCoach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "E aí, meu amigo! Sou o **Bruno Gagliardi**, autor do seu protocolo de 90 dias. Estou aqui como seu **AI Coach pessoal** para te ajudar a esculpir o shape, tirar dúvidas sobre o plano de nutrição em blocos, treinos ABCD intensificados ou cardio estratégico.\n\nQual é a sua dúvida de hoje? Vamos pra cima do shape dos sonhos!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPrompts = [
    "Qual bloco alimentar eu escolho?",
    "Como trocar arroz por batata?",
    "O que é LISS e HIIT no cardio?",
    "Errei no final de semana, e agora?",
    "Como funciona o Drop-set na Fase 2?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorMsg(null);
    const updatedMessages = [...messages, { role: "user" as const, content: text }];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocorreu um erro ao obter resposta do servidor.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err: any) {
      console.error("AI Coach Chat Error:", err);
      setErrorMsg(err.message || "Erro de conexão com o servidor. Verifique se o backend está ativo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend(input);
    }
  };

  // Basic function to format bold and bullet points in text safely without full react-markdown
  const formatMsgContent = (text: string) => {
    return text.split("\n").map((line, lineIdx) => {
      // Check for bullet lines
      const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("* ") || /^\d+\./.test(line.trim());
      let lineText = line;
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        lineText = line.trim().substring(2);
      }

      // Parse markdown-like bold strings "**text**"
      const parts = [];
      let currentIdx = 0;
      const boldRegex = /\*\*(.*?)\*\*/g;
      let match;

      while ((match = boldRegex.exec(lineText)) !== null) {
        if (match.index > currentIdx) {
          parts.push(lineText.substring(currentIdx, match.index));
        }
        parts.push(
          <strong key={match.index} className="text-red-500 font-semibold">
            {match[1]}
          </strong>
        );
        currentIdx = boldRegex.lastIndex;
      }

      if (currentIdx < lineText.length) {
        parts.push(lineText.substring(currentIdx));
      }

      if (isBullet) {
        return (
          <li key={lineIdx} className="ml-5 list-disc text-sm text-zinc-300 leading-relaxed mb-1">
            {parts}
          </li>
        );
      }

      return (
        <p key={lineIdx} className="text-sm text-zinc-300 leading-relaxed mb-2.5 min-h-[1px]">
          {parts}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col h-[600px] bg-[#111111] border border-[#ff0000]/15 rounded-lg overflow-hidden">
      {/* Advisor Header */}
      <div className="p-4 bg-[#0b0b0b] border-b border-[#ff0000]/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-display font-black text-sm border border-red-500 tracking-wide">
              BG
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-zinc-950 rounded-full"></span>
          </div>
          <div>
            <h4 className="font-display font-bold text-white text-sm">Bruno Gagliardi</h4>
            <div className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#ff0000] animate-pulse" />
              <span className="text-[10px] text-zinc-400 font-mono">Coach do Protocolo • AI</span>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-[#111111] border border-[#ff0000]/15 rounded-full text-[10px] text-zinc-400 font-mono">
          <Dumbbell className="w-3 h-3 text-[#ff0000] animate-spin" />
          <span>Foco no Shape</span>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 max-w-[85%] ${
              msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            {msg.role === "assistant" ? (
              <div className="w-8 h-8 rounded-full bg-red-950 border border-[#ff0000]/30 flex items-center justify-center text-[#ff0000] text-xs font-black shrink-0">
                BG
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#111111] border border-zinc-800 flex items-center justify-center text-zinc-300 text-xs font-bold shrink-0">
                U
              </div>
            )}

            <div
              className={`p-3.5 rounded-lg ${
                msg.role === "user"
                  ? "bg-[#ff0000] text-white rounded-tr-none shadow-[0_0_15px_rgba(255,0,0,0.15)]"
                  : "bg-[#0c0c0c] border border-[#ff0000]/10 text-zinc-300 rounded-tl-none"
              }`}
            >
              <div className="space-y-1">
                {msg.role === "user" ? (
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                ) : (
                  formatMsgContent(msg.content)
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 max-w-[85%] mr-auto items-center">
            <div className="w-8 h-8 rounded-full bg-red-950 border border-[#ff0000]/30 flex items-center justify-center text-[#ff0000] text-xs font-black shrink-0">
              BG
            </div>
            <div className="p-4 bg-[#0c0c0c] border border-[#ff0000]/10 rounded-lg rounded-tl-none flex items-center gap-2 text-xs text-zinc-400 font-mono">
              <Loader2 className="w-4 h-4 animate-spin text-[#ff0000]" />
              <span>Bruno está digitando...</span>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 bg-red-500/10 border border-[#ff0000]/20 rounded-lg flex items-start gap-2 max-w-md mx-auto text-xs text-red-400 leading-normal">
            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
            <div>
              <p className="font-semibold mb-0.5">Erro ao comunicar com o Coach</p>
              <p>{errorMsg}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion tags */}
      {messages.length === 1 && (
        <div className="px-4 py-2 bg-[#050505] border-t border-[#ff0000]/10 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
          {suggestionPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1.5 bg-[#111111] hover:bg-zinc-900 border border-[#ff0000]/15 hover:border-[#ff0000]/45 text-zinc-300 hover:text-white rounded-full text-xs transition duration-200 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input area */}
      <div className="p-4 bg-[#050505] border-t border-[#ff0000]/10 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder={isLoading ? "Aguarde o retorno do Coach..." : "Pergunte ao Coach Bruno sobre dieta, treinos..."}
          disabled={isLoading}
          className="flex-1 px-4 py-3 bg-[#111111] border border-zinc-800 focus:border-[#ff0000] focus:ring-1 focus:ring-[#ff0000] text-white placeholder-zinc-500 rounded text-sm outline-none transition font-medium"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={!input.trim() || isLoading}
          className="p-3 bg-[#ff0000] hover:bg-[#e60000] disabled:bg-[#111111] disabled:text-zinc-600 text-white rounded transition duration-200 shadow-[0_0_15px_rgba(255,0,0,0.25)] hover:shadow-[0_0_25px_rgba(255,0,0,0.45)] cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
