export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  content: string[];
}

export interface Meal {
  name: string;
  blocoP: string;
  blocoM: string;
  blocoG: string;
}

export interface WorkoutExercise {
  name: string;
  setsReps: string;
  notes?: string;
}

export interface WorkoutDay {
  letter: string;
  title: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutPhase {
  name: string;
  weeks: string;
  focus: string;
  description: string;
  workouts: WorkoutDay[];
}

export interface Substitution {
  original: string;
  options: string[];
}

export const EBOOK_METADATA = {
  title: "PROTOCOLO DEFINIÇÃO 90 DIAS",
  subtitle: "O Método Prático para Perder Gordura e Desenhar o Corpo",
  author: "Bruno Gagliardi",
  stats: {
    pages: 90,
    chapters: 7,
    phases: 3,
    successRate: "98%",
  }
};

export const INTRODUCTION = {
  title: "Boas-Vindas: O Seu Ponto de Partida",
  authorBio: {
    name: "Bruno Gagliardi",
    text: "Atleta de musculação há mais de 20 anos, estudante de Nutrição e especialista em performance. Na infância, enfrentei a obesidade e o bullying, e foi justamente essa dor que me impulsionou a transformar minha vida. Ao longo dos anos, testei dietas, suplementos e diversas estratégias em busca de performance e estética. Hoje, compartilho conhecimento prático e baseado em experiência real para ajudar outras pessoas a alcançarem sua melhor versão da forma certa.",
    bulletPoints: [
      "Atleta há mais de 20 anos",
      "Estudante de Nutrição",
      "Especialista em Peptídeos",
      "Consultor esportivo"
    ]
  },
  challenge: {
    title: "O Seu Primeiro Desafio: O Registro do Dia Zero",
    description: "Para o seu cérebro entender que o jogo começou, você precisa registrar o seu ponto de partida. O peso na balança oscila muito por conta de água e glicogênio, então o nosso principal parâmetro visual serão as fotos. Amanhã de manhã, em jejum, tire 3 fotos (com roupas de treino ou banho):",
    steps: [
      "De frente (braços relaxados ao lado do corpo)",
      "De perfil/lado",
      "De costas"
    ],
    footer: "Guarde essas fotos em uma pasta no seu celular. Elas serão o seu maior combustível quando completarmos as primeiras 4 semanas de protocolo."
  }
};

export const PHASES_DATA = [
  {
    id: "fase1",
    name: "Fase 1 (Dias 1 a 30)",
    title: "Ativação e Base Metabólica",
    focus: "Desinflamar o organismo, ajustar a rotina e ensinar seus músculos a contraírem com eficiência.",
    description: "Nas primeiras duas semanas, é comum notar uma perda de peso rápida na balança (retenção de líquidos e diminuição do inchaço). Seu corpo está se preparando para queimar gordura de verdade.",
    cardio: "30 a 40 minutos de LISS no Treino D. Opcional nos outros dias (20 min)."
  },
  {
    id: "fase2",
    name: "Fase 2 (Dias 31 a 60)",
    title: "Intensificação e Densidade Choque",
    focus: "Atacar os estoques de gordura mantendo a massa magra ativa.",
    description: "É aqui que a mágica visual começa a aparecer. Suas roupas vão vestir diferente, e os primeiros desenhos musculares começam a dar as caras. O treino fica mais denso e o cardio aumenta.",
    cardio: "3 a 4 vezes na semana pós-treino. Opção de 40 min de LISS ou 15 a 20 min de HIIT."
  },
  {
    id: "fase3",
    name: "Fase 3 (Dias 61 a 90)",
    title: "Lapidação e Máxima Definição",
    focus: "Queimar a gordura teimosa e revelar os cortes musculares.",
    description: "Esta é a fase mais desafiadora e recompensadora. O espelho vai mostrar um corpo muito mais denso, firme e 'seco'.",
    cardio: "Diário e obrigatório (5 a 6 vezes na semana). 45 a 50 minutos de LISS por dia (pós-treino ou em jejum)."
  }
];

export const CHECKLIST_DAILY = [
  {
    title: "Água (O Solvente da Gordura)",
    description: "Consuma entre 3 a 4 litros de água todos os dias. A queima de gordura (lipólise) depende diretamente de um corpo bem hidratado."
  },
  {
    title: "Sono Reparador",
    description: "Tente dormir entre 6 e 8 horas por noite, lembrando que a qualidade e profundidade do sono regulam os hormônios da fome e ressetam seu metabolismo."
  },
  {
    title: "Aumente o seu NEAT (Gasto Calórico Invisível)",
    description: "Mantenha-se ativo no dia a dia: suba escadas, vá a pé, movimente-se nas pequenas pausas. Esse gasto acelera drasticamente a queima."
  },
  {
    title: "Regra dos 80% (Consistência Realista)",
    description: "Esqueça a neurose dos 100%. Constância vence o perfeccionismo. Errou uma refeição? Volte para o plano imediatamente na próxima."
  }
];

export const NUTRITION_BLOCKS = [
  {
    id: "P",
    name: "Bloco P (Até 65kg)",
    desc: "Ideal para pessoas mais leves que precisam de um ajuste fino para acelerar a queima de gordura sem perder tônus."
  },
  {
    id: "M",
    name: "Bloco M (De 66kg a 85kg)",
    desc: "O padrão ouro. Perfeito para a maioria das pessoas que buscam recomposição corporal (perder gordura e ganhar definição ao mesmo tempo)."
  },
  {
    id: "G",
    name: "Bloco G (Acima de 85kg)",
    desc: "Aporte maior de proteínas e alimentos volumosos para garantir a saciedade e proteger o metabolismo de quem tem mais estrutura."
  }
];

export const MEALS_TRADITIONAL: Meal[] = [
  {
    name: "Café da Manhã / Desjejum",
    blocoP: "2 ovos inteiros mexidos + 1 fatia de pão de forma integral + 1 colher de sobremesa de requeijão light + 1 fruta média (ex: maçã ou 100g de mamão).",
    blocoM: "3 ovos inteiros mexidos + 2 fatias de pão de forma integral + 1 colher de sopa de requeijão light + 1 fruta média + café preto sem açúcar à vontade.",
    blocoG: "3 ovos inteiros mexidos + 2 fatias de pão de forma integral + 1 colher de sopa cheia de requeijão light + 1 dose de Whey Protein (batido com água) + 1 fruta média."
  },
  {
    name: "Almoço (Refeição Principal 1)",
    blocoP: "100g de filé de frango grelhado + 80g de arroz + 1 concha rasa de feijão + 1 colher de chá de azeite de oliva + Salada verde e legumes à vontade.",
    blocoM: "150g de filé de frango grelhado + 120g de arroz + 1 concha de feijão + 1 colher de sopa rasa de azeite de oliva + Salada verde e legumes à vontade.",
    blocoG: "200g de filé de frango grelhado + 150g de arroz + 1 concha cheia de feijão + 1 colher de sopa de azeite de oliva + Salada verde e legumes à vontade."
  },
  {
    name: "Lanche da Tarde / Pré-Treino",
    blocoP: "1 iogurte natural desnatado + 20g de aveia em flocos + 1 banana picada.",
    blocoM: "1 dose de Whey Protein + 30g de aveia em flocos + 1 banana picada ou 150g de morangos.",
    blocoG: "1 dose e meia de Whey Protein + 40g de aveia em flocos + 1 banana picada + 10g de castanhas ou amendoim."
  },
  {
    name: "Jantar (Refeição Principal 2)",
    blocoP: "100g de patinho moído ou filé de tilápia + 100g de batata doce ou inglesa cozida + 1 colher de chá de azeite de oliva + Legumes à vontade.",
    blocoM: "150g de patinho moído ou filé de tilápia + 150g de batata doce ou inglesa cozida + 1 colher de sopa rasa de azeite de oliva + Legumes à vontade.",
    blocoG: "200g de patinho moído ou filé de tilápia + 200g de batata doce ou inglesa cozida + 1 colher de sopa de azeite de oliva + Legumes à vontade."
  }
];

export const MEALS_VEGAN = [
  {
    name: "Café da Manhã",
    detail: "120g de Tofu firme grelhado (temperado com cúrcuma) + 2 fatias de pão de forma integral + 1 colher de sopa de homus + 1 fruta média."
  },
  {
    name: "Almoço",
    detail: "1 concha cheia de Grão-de-bico ou Lentilha + 120g de Arroz integral + 100g de Hambúrguer de ervilha ou Soja texturizada + 1 colher de sopa rasa de azeite de oliva + Salada e legumes à vontade."
  },
  {
    name: "Lanche da Tarde",
    detail: "1 dose de Proteína Isolada Vegetal (ervilha ou arroz) + 30g de aveia em flocos + 1 banana picada + 10g de mix de castanhas."
  },
  {
    name: "Jantar",
    detail: "150g de Tofu firme ou Soja Texturizada + 150g de Batata doce ou inglesa cozida + 1 colher de sopa rasa de azeite de oliva + Brócolis e legumes à vontade."
  }
];

export const BRUNO_RULES = [
  {
    title: "Regra de Ouro para a Fome",
    desc: "No almoço e no jantar, metade do seu prato deve ser preenchido por legumes e verduras de baixo valor calórico (alface, brócolis, abobrinha). Eles trazem saciedade extrema com quase zero caloria."
  },
  {
    title: "Sobrevivência nos Finais de Semana",
    desc: "O maior erro é ativar o 'modo destruição' na sexta à noite e desligar só domingo. Utilize as estratégias:\n\n1. Regra da Refeição Única Livre: Escolha apenas uma refeição livre na semana (ex: jantar de sábado) com moderação. O resto segue o plano.\n2. Não Vá Com Fome: Coma um lanche proteico (Whey/ovos) antes de ir a eventos para evitar comer por impulso.\n3. Gerencie Calorias Líquidas: Evite álcool e bebidas açucaradas. Se for beber, destilados com água com gás e intercale com muita água pura."
  },
  {
    title: "Como Lidar com a Compulsão Alimentar",
    desc: "A vontade incontrolável costuma ser fome emocional (ansiedade/tédio). Para quebrá-la:\n\n1. Teste do Prato de Frango: Pergunte-se se comeria um prato de frango com brócolis agora. Se sim, coma a refeição do plano. Se não, é apenas gatilho emocional.\n2. Regra dos 15 Minutos: O pico da urgência por doce dura 15 minutos. Beba água, mude de ambiente ou escove os dentes.\n3. Ambiente Limpo: Não estoque doces ou bolachas em casa. A preguiça de sair para buscar te salvará."
  },
  {
    title: "Como Ler Rótulos de Alimentos",
    desc: "1. Ordem de Ingredientes: É decrescente. O primeiro ingrediente deve ser a farinha integral no pão integral, não farinha de trigo enriquecida.\n2. Nomes Escondidos de Açúcar: Evite xarope de milho, maltodextrina, sacarose, frutose, açúcar invertido e glucose.\n3. Porção da Tabela Nutricional: Verifique se os dados são de apenas uma porção pequena (ex: 3 biscoitos) para não consumir 5x mais sem perceber."
  }
];

export const SUBSTITUTIONS_PROTEINS: Substitution[] = [
  {
    original: "100g de Filé de Frango Grelhado",
    options: ["100g de Patinho moído / Alcatra", "120g de Filé de Tilápia / Pescada", "120g de Camarão grelhado"]
  },
  {
    original: "2 Ovos Inteiros (no Café da Manhã)",
    options: ["2 fatias médias (50g) de Queijo Muçarela", "70g de frango desfiado + 1 colher de chá de azeite", "100g de Creme de Ricota / Cottage"]
  },
  {
    original: "1 dose de Whey Protein",
    options: ["120g de filé de frango desfiado", "150g de clara de ovo cozida (4 a 5 claras)", "150g de Iogurte Grego Tradicional / Zero Gordura"]
  }
];

export const SUBSTITUTIONS_CARBS: Substitution[] = [
  {
    original: "100g de Arroz Cozido",
    options: ["100g de Batata Doce cozida", "120g de Batata Inglesa cozida", "90g de Mandioca cozida", "100g de Macarrão cozido", "30g de Aveia em flocos"]
  }
];

export const GROCERY_LIST = {
  proteins: ["Filé de frango", "Patinho moído ou Alcatra", "Ovos", "Requeijão Light", "Queijo Muçarela", "Whey Protein", "Tofu firme"],
  carbs: ["Arroz (branco/integral)", "Feijão", "Batata doce", "Batata inglesa", "Pão integral de forma", "Aveia em flocos", "Banana", "Maçã", "Mamão", "Morango"],
  fats: ["Azeite de Oliva Extra Virgem", "Castanhas ou Amendoim", "Tempero natural (Cúrcuma, Pimenta, Orégano, Alho)"]
};

export const WORKOUT_PHASES: WorkoutPhase[] = [
  {
    name: "Fase 1 (Semanas 1 a 4)",
    weeks: "Semanas 1-4",
    focus: "Ativação e Base Metabólica",
    description: "Cadência Controlada: Descida lenta (2 a 3 segundos), subida explosiva. Progressão de carga onde as últimas repetições sejam difíceis. Tempo de descanso: 60 a 90 segundos.",
    workouts: [
      {
        letter: "A",
        title: "Membros Inferiores Completo (Quadríceps e Posterior)",
        exercises: [
          { name: "Cadeira Extensora", setsReps: "4 séries x 12 a 15 repetições" },
          { name: "Agachamento Livre ou Smith", setsReps: "4 séries x 10 a 12 repetições" },
          { name: "Leg Press 45°", setsReps: "3 séries x 12 repetições" },
          { name: "Mesa ou Cadeira Flexora", setsReps: "4 séries x 10 a 12 repetições" },
          { name: "Stiff com Halteres ou Barra", setsReps: "3 séries x 12 repetições" }
        ]
      },
      {
        letter: "B",
        title: "Peito, Ombros e Tríceps",
        exercises: [
          { name: "Supino Reto (Barra ou Halteres)", setsReps: "4 x 10 a 12 repetições" },
          { name: "Supino Inclinado com Halteres", setsReps: "3 x 12 repetições" },
          { name: "Desenvolvimento com Halteres", setsReps: "3 x 10 a 12 repetições" },
          { name: "Elevação Lateral", setsReps: "4 x 12 a 15 repetições" },
          { name: "Tríceps Pulley", setsReps: "4 x 12 repetições" },
          { name: "Tríceps Testa com Halteres", setsReps: "3 x 10 a 12 repetições" }
        ]
      },
      {
        letter: "C",
        title: "Costas, Bíceps e Abdômen",
        exercises: [
          { name: "Puxada Alta Aberta (Pulley)", setsReps: "4 x 12 repetições" },
          { name: "Remada Baixa Sentado (Triângulo)", setsReps: "3 x 10 a 12 repetições" },
          { name: "Remada Unilateral com Halter (Serrote)", setsReps: "3 x 12 repetições" },
          { name: "Rosca Direta", setsReps: "4 x 12 repetições" },
          { name: "Rosca Martelo com Halteres", setsReps: "3 x 12 repetições" },
          { name: "Abdominal Supra (Solo)", setsReps: "4 x 15 a 20 repetições" }
        ]
      },
      {
        letter: "D",
        title: "Panturrilhas, Abdômen e Cardio Estratégico",
        exercises: [
          { name: "Gêmeos em Pé", setsReps: "4 x 15 a 20 repetições" },
          { name: "Gêmeos Sentado", setsReps: "4 x 15 repetições" },
          { name: "Abdominal Infra (Elevação de pernas)", setsReps: "4 x 12 a 15 repetições" },
          { name: "Prancha Isométrica", setsReps: "3 x 30 a 45 segundos" },
          { name: "Cardio LISS (Esteira/Bike em ritmo moderado)", setsReps: "30 a 40 minutos contínuos" }
        ]
      }
    ]
  },
  {
    name: "Fase 2 (Semanas 5 a 8)",
    weeks: "Semanas 5-8",
    focus: "Intensificação e Densidade Choque",
    description: "Introdução de técnicas avançadas na última série: Drop-set (DS) [falha, reduz peso ~30%, falha novamente] e Rest-Pause (RP) [falha, descansa 15s, repete com mesmo peso]. Descanso: 60-90 segundos.",
    workouts: [
      {
        letter: "A",
        title: "Membros Inferiores Completo",
        exercises: [
          { name: "Cadeira Extensora", setsReps: "4 séries x 10 a 12 [Última em Drop-set]" },
          { name: "Leg Press 45°", setsReps: "4 séries x 10 a 12 repetições" },
          { name: "Agachamento Hack ou Smith", setsReps: "3 séries x 10 repetições" },
          { name: "Cadeira Flexora", setsReps: "4 séries x 10 a 12 [Última em Rest-Pause]" },
          { name: "Stiff", setsReps: "4 séries x 10 repetições" }
        ]
      },
      {
        letter: "B",
        title: "Peito, Ombros e Tríceps",
        exercises: [
          { name: "Supino Reto com Halteres", setsReps: "4 x 10 repetições" },
          { name: "Supino Inclinado Máquina", setsReps: "3 x 10 a 12 [Última em Drop-set]" },
          { name: "Peck Deck", setsReps: "3 x 12 repetições" },
          { name: "Elevação Lateral", setsReps: "4 x 12 a 15 [Última em Drop-set]" },
          { name: "Desenvolvimento com Halteres", setsReps: "3 x 10 repetições" },
          { name: "Tríceps Pulley", setsReps: "4 x 10 a 12 [Última em Rest-Pause]" },
          { name: "Tríceps Corda", setsReps: "3 x 12 repetições" }
        ]
      },
      {
        letter: "C",
        title: "Costas, Bíceps e Abdômen",
        exercises: [
          { name: "Puxada Alta Aberta (Pulley)", setsReps: "4 x 10 a 12 [Última em Drop-set]" },
          { name: "Remada Cavalinho", setsReps: "4 x 10 repetições" },
          { name: "Pulldown na Polia", setsReps: "3 x 12 repetições" },
          { name: "Rosca Direta na Polia", setsReps: "4 x 10 a 12 [Última em Rest-Pause]" },
          { name: "Rosca Alternada", setsReps: "3 x 12 repetições" },
          { name: "Abdominal Polia Corda", setsReps: "4 x 15 repetições" },
          { name: "Abdominal Supra Solo", setsReps: "4 x até a falha" }
        ]
      },
      {
        letter: "D",
        title: "Panturrilhas, Abdômen e Cardio Estratégico",
        exercises: [
          { name: "Gêmeos em Pé", setsReps: "4 x 15 a 20 [Última em Drop-set]" },
          { name: "Gêmeos Sentado", setsReps: "4 x 12 a 15 repetições" },
          { name: "Abdominal Infra", setsReps: "4 x 15 repetições" },
          { name: "Prancha Isométrica", setsReps: "4 x 45 a 60 segundos" },
          { name: "Cardio LISS (Pós-treino ou HIIT)", setsReps: "40 minutos de LISS ou 15 a 20 minutos de HIIT" }
        ]
      }
    ]
  },
  {
    name: "Fase 3 (Semanas 9 a 12)",
    weeks: "Semanas 9-12",
    focus: "Lapidação e Máxima Definição",
    description: "Descanso reduzido para 45-60 segundos. Intensidade máxima e exaustão extrema para queimar as gorduras teimosas e revelar cortes densos e secos.",
    workouts: [
      {
        letter: "A",
        title: "Membros Inferiores Completo",
        exercises: [
          { name: "Cadeira Extensora", setsReps: "4 séries x 12 a 15 [Última em Drop-set Duplo]" },
          { name: "Leg Press 45°", setsReps: "4 séries x 10 a 12 repetições" },
          { name: "Agachamento Hack ou Smith", setsReps: "4 séries x 10 repetições" },
          { name: "Cadeira Flexora", setsReps: "4 séries x 12 [Última em Rest-Pause]" },
          { name: "Stiff com Halteres", setsReps: "4 séries x 12 repetições" }
        ]
      },
      {
        letter: "B",
        title: "Peito, Ombros e Tríceps",
        exercises: [
          { name: "Supino Inclinado com Halteres", setsReps: "4 x 10 a 12 repetições" },
          { name: "Supino Reto Máquina", setsReps: "4 x 10 [Última em Drop-set]" },
          { name: "Crucifixo Inclinado", setsReps: "3 x 12 repetições" },
          { name: "Elevação Lateral", setsReps: "4 x 12 a 15 [Última em Drop-set Duplo]" },
          { name: "Desenvolvimento Máquina", setsReps: "3 x 10 repetições" },
          { name: "Tríceps Pulley Corda", setsReps: "4 x 12 [Última em Rest-Pause]" },
          { name: "Tríceps Testa", setsReps: "3 x 10 a 12 repetições" }
        ]
      },
      {
        letter: "C",
        title: "Costas, Bíceps e Abdômen",
        exercises: [
          { name: "Puxada Alta Aberta (Pulley)", setsReps: "4 x 10 a 12 [Última em Drop-set]" },
          { name: "Remada Baixa Triângulo", setsReps: "4 x 10 [Com 1s de pico de contração]" },
          { name: "Remada Unilateral Serrote", setsReps: "3 x 12 repetições" },
          { name: "Pulldown na Polia", setsReps: "3 x 12 a 15 repetições" },
          { name: "Rosca Direta Barra W", setsReps: "4 x 10 a 12 [Última em Rest-Pause]" },
          { name: "Rosca Concentrada ou Alternada", setsReps: "3 x 12 repetições" },
          { name: "Abdominal Supra Remador", setsReps: "4 x até a falha" },
          { name: "Abdominal Polia Corda", setsReps: "4 x 12 a 15 repetições" }
        ]
      },
      {
        letter: "D",
        title: "Panturrilhas, Abdômen e Cardio Estratégico",
        exercises: [
          { name: "Gêmeos em Pé", setsReps: "4 x 15 a 20 [Última em Drop-set]" },
          { name: "Gêmeos Sentado", setsReps: "4 x 15 repetições" },
          { name: "Abdominal Infra Barra ou Solo", setsReps: "4 x 15 repetições" },
          { name: "Prancha Isométrica", setsReps: "4 x 60 segundos" },
          { name: "Cardio LISS (Obrigatório e Diário)", setsReps: "45 a 50 minutos diários (pós-treino ou jejum)" }
        ]
      }
    ]
  }
];

export const CARDIO_ZONES = {
  title: "Zona Alvo de Queima (BPM)",
  range: "110 a 130 BPM",
  desc: "O seu coração deve se manter estritamente nesta faixa. Nessa frequência de batimentos por minuto, o corpo utiliza predominantemente a gordura livre como fonte de energia e não agride a recuperação muscular.",
  tip: "Utilize um relógio inteligente (smartwatch) para monitorar seus batimentos em tempo real e garantir que você está na zona exata sem desgastar seus músculos."
};

export const CARDIO_TYPES = [
  {
    name: "LISS (Low Intensity Steady State)",
    desc: "Cardio de Baixa Intensidade e Estado Constante, como caminhada acelerada na esteira ou pedalada na bike.",
    why: "Nessa faixa de 110 a 130 BPM, o corpo oxida gordura diretamente e preserva totalmente a musculatura contra o catabolismo."
  },
  {
    name: "HIIT (High Intensity Interval Training)",
    desc: "Treino Intervalado de Alta Intensidade. Tiros de energia máxima seguidos por recuperação ativa.",
    example: "30 segundos de tiro máximo na esteira por 1 minuto de caminhada lenta, repetido por 15 a 20 minutos.",
    why: "Eleva drasticamente o consumo de oxigênio pós-exercício (efeito EPOC), mantendo o metabolismo acelerado e queimando calorias por horas."
  }
];

export const SUPPLEMENTS = [
  {
    name: "1. Creatina (Força e Densidade)",
    dose: "Mínimo: 5g todos os dias, sem interrupção. Otimizado: 10g/dia para quem tem maior volume de massa magra.",
    desc: "Funciona por acúmulo crônico no organismo, hidratando a célula muscular por dentro, deixando o músculo denso e forte."
  },
  {
    name: "2. Whey Protein (Praticidade e Proteção)",
    dose: "Uso conforme a necessidade do cardápio para bater a meta de proteínas.",
    desc: "Alimento em pó de alta qualidade. Excelente praticidade e protetor da massa magra contra o catabolismo."
  },
  {
    name: "3. Estimulantes e Termogênicos (Energia Segura)",
    dose: "Cafeína: 150mg a 400mg, 30-45 min antes do treino (evite até 6h antes de dormir). Alerta: NÃO use em cápsulas se tiver arritmia ou ansiedade severa.",
    alternative: "Alternativa Segura: EGCG (Extrato de Chá Verde) - 200mg a 400mg ao dia pela manhã ou pré-treino. Auxilia a termogênese e oxidação de gordura sem alterar o ritmo cardíaco."
  }
];

export const KEEP_RESULTS = {
  title: "Como Manter os Resultados Após os 90 Dias",
  intro: "A estratégia definitiva para consolidar o seu novo corpo e evitar o efeito sanfona.",
  dietReversa: {
    title: "A Transição Conscienciosa (Dieta Reversa)",
    desc: "Para manter o seu abdômen desenhado e a gordura bem longe, você precisa reeducar o seu metabolismo a aceitar mais comida sem acumular gordura.",
    weeks13_14: "Semanas 13 e 14 (Pós-Protocolo): Mantenha a mesma estrutura de treinos e cardio. Na alimentação, adicione cerca de 15% a 20% a mais de carboidratos nas suas refeições base (ex: aumentar 30g de arroz no almoço e 40g de batata no jantar). Isso normaliza seus hormônios da fome (leptina e grelina).",
    cardioAdjust: "Ajuste de Cardio: Não zere o cardio da noite para o dia. Reduza a frequência de forma gradual (ex: de 6 vezes na semana para 4 vezes estáveis de 30 a 40 minutos de LISS)."
  },
  lifestyle: {
    title: "Estilo de Vida e Independência",
    points: [
      "Mantenha a musculação pesada como sua atividade principal para garantir tônus e saúde metabólica.",
      "Não renuncie ao seu NEAT elevado; continue ativo no seu dia a dia.",
      "Utilize a Tabela de Substituições para comer o que gosta com flexibilidade, mantendo o controle das porções."
    ],
    footer: "O seu corpo é o reflexo dos seus hábitos diários. Seus 90 dias terminaram, mas o seu novo estilo de vida está apenas começando."
  }
};

export const FAQ_DATA = [
  {
    q: "Como recebo o eBook?",
    a: "O acesso é imediato após a confirmação do pagamento. Você receberá o eBook completo em PDF de alta qualidade e poderá acessá-lo diretamente pela nossa área de membros exclusiva ou fazer o download no celular, tablet ou computador."
  },
  {
    q: "Preciso de suplementos caros para ter resultado?",
    a: "Não. A suplementação recomendada é simples (Creatina e Whey) e atua apenas como aliada para praticidade e otimização. A base real dos resultados está no plano alimentar estruturado e nos treinos de alta intensidade."
  },
  {
    q: "Posso fazer os treinos em casa?",
    a: "O protocolo foi projetado preferencialmente para academia (musculação), pois a progressão de carga é um pilar crucial para manter a massa muscular enquanto queima gordura. Porém, no capítulo de substituição e teoria, ensinamos os fundamentos caso queira adaptar."
  },
  {
    q: "Tenho quanto tempo de acesso?",
    a: "O acesso à nossa plataforma de membros e ao download do eBook é vitalício. Você pode ler, baixar e usar o protocolo quantas vezes quiser, incluindo todas as atualizações futuras."
  },
  {
    q: "O que é esse método de 90 dias?",
    a: "É uma metodologia dividida em 3 fases estratégicas de 30 dias (Ativação, Intensificação e Lapidação) projetada para evitar que seu metabolismo estagne e forçar seu corpo a utilizar gordura como fonte de energia contínua."
  },
  {
    q: "Posso fazer substituições nos alimentos?",
    a: "Com certeza! O eBook conta com uma Tabela de Substituições Inteligentes (Capítulo 3) que ensina como trocar arroz por batata, frango por patinho ou tilápia, ovos por queijo muçarela ou ricota, de forma simples e equivalente."
  },
  {
    q: "Tenho suporte ou consultoria individualizada incluída?",
    a: "Este eBook é um protocolo geral de autoexecução de altíssima eficiência. Se você busca acompanhamento individualizado com dieta calculada sob medida, treinos personalizados e suporte diário, pode aplicar para a Consultoria Individual da Team BG na seção do especialista Bruno Gagliardi."
  }
];
