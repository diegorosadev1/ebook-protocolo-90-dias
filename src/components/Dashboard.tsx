import React, { useState, useEffect } from "react";
import { 
  BookOpen, Calculator, Dumbbell, ShoppingCart, MessageSquare, 
  Search, ChevronRight, CheckSquare, Square, Check, Clock, 
  RotateCcw, Play, Pause, Plus, Trash2, ShieldCheck, Download, Award
} from "lucide-react";
import { 
  EBOOK_METADATA, INTRODUCTION, PHASES_DATA, CHECKLIST_DAILY, 
  NUTRITION_BLOCKS, MEALS_TRADITIONAL, MEALS_VEGAN, BRUNO_RULES, 
  SUBSTITUTIONS_PROTEINS, SUBSTITUTIONS_CARBS, GROCERY_LIST, 
  WORKOUT_PHASES, CARDIO_ZONES, CARDIO_TYPES, SUPPLEMENTS, KEEP_RESULTS, FAQ_DATA
} from "../ebookContent";
import AiCoach from "./AiCoach";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"reader" | "calculator" | "workouts" | "grocery" | "coach">("reader");
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadToast, setDownloadToast] = useState(false);

  // Weight calculator states
  const [userWeight, setUserWeight] = useState<number | "">("");
  const [selectedBlock, setSelectedBlock] = useState<"P" | "M" | "G">("M");
  const [dietType, setDietType] = useState<"traditional" | "vegan">("traditional");

  // Workout planner states
  const [currentPhaseIdx, setCurrentPhaseIdx] = useState(0);
  const [currentWorkoutLetter, setCurrentWorkoutLetter] = useState<"A" | "B" | "C" | "D">("A");
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});

  // Rest Timer states
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [timerInitial, setTimerInitial] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Grocery states
  const [customGroceries, setCustomGroceries] = useState<string[]>([]);
  const [newGroceryItem, setNewGroceryItem] = useState("");
  const [groceryChecked, setGroceryChecked] = useState<Record<string, boolean>>({});

  // Active Reader chapter selection
  const [selectedChapter, setSelectedChapter] = useState<string>("intro");

  // Load persistence from local storage
  useEffect(() => {
    try {
      const savedGroceries = localStorage.getItem("bg_custom_groceries");
      if (savedGroceries) setCustomGroceries(JSON.parse(savedGroceries));

      const savedChecked = localStorage.getItem("bg_grocery_checked");
      if (savedChecked) setGroceryChecked(JSON.parse(savedChecked));

      const savedCompleted = localStorage.getItem("bg_completed_exercises");
      if (savedCompleted) setCompletedExercises(JSON.parse(savedCompleted));

      const savedWeight = localStorage.getItem("bg_user_weight");
      if (savedWeight) {
        const wt = parseFloat(savedWeight);
        setUserWeight(wt);
        calculateWeightBlock(wt);
      }
    } catch (e) {
      console.error("Local storage loading error:", e);
    }
  }, []);

  // Save groceries when changed
  useEffect(() => {
    localStorage.setItem("bg_custom_groceries", JSON.stringify(customGroceries));
  }, [customGroceries]);

  useEffect(() => {
    localStorage.setItem("bg_grocery_checked", JSON.stringify(groceryChecked));
  }, [groceryChecked]);

  useEffect(() => {
    localStorage.setItem("bg_completed_exercises", JSON.stringify(completedExercises));
  }, [completedExercises]);

  // Handle calculator input
  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value === "" ? "" : parseFloat(e.target.value);
    setUserWeight(val);
    if (typeof val === "number" && !isNaN(val)) {
      calculateWeightBlock(val);
      localStorage.setItem("bg_user_weight", val.toString());
    }
  };

  const calculateWeightBlock = (wt: number) => {
    if (wt <= 65) {
      setSelectedBlock("P");
    } else if (wt > 65 && wt <= 85) {
      setSelectedBlock("M");
    } else {
      setSelectedBlock("G");
    }
  };

  // Rest Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
      // Optional subtle sound simulation or notification
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds]);

  const startTimer = (seconds: number) => {
    setTimerInitial(seconds);
    setTimerSeconds(seconds);
    setIsTimerRunning(true);
  };

  // Add custom grocery item
  const addGroceryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroceryItem.trim()) return;
    setCustomGroceries([...customGroceries, newGroceryItem.trim()]);
    setNewGroceryItem("");
  };

  // Remove custom grocery item
  const removeGroceryItem = (index: number) => {
    setCustomGroceries(customGroceries.filter((_, i) => i !== index));
  };

  const toggleGroceryChecked = (item: string) => {
    setGroceryChecked(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  // Download simulation - using state notification toast instead of window.alert
  const triggerPDFDownload = () => {
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 5000);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans">
      {/* Premium Dashboard Header */}
      <header className="bg-[#050505] border-b border-[#ff0000]/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#ff0000] rounded flex items-center justify-center text-white font-display font-black text-sm tracking-widest border border-red-500 shadow-[0_0_15px_rgba(255,0,0,0.3)]">
              BG
            </div>
            <div>
              <h1 className="font-display font-black text-base text-white tracking-tight uppercase">
                MEMBER AREA <span className="text-[#ff0000] ml-1 tracking-wider text-xs font-black">BG FITNESS</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Protocolo Definição 90 Dias</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <button 
              onClick={triggerPDFDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] hover:bg-zinc-900 border border-[#ff0000]/25 hover:border-[#ff0000]/45 text-xs font-extrabold text-zinc-300 hover:text-white rounded transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#ff0000]" />
              <span>Baixar PDF Completo</span>
            </button>
            <div className="flex items-center gap-1 px-3 py-1.5 bg-[#ff0000]/10 border border-[#ff0000]/20 text-xs font-mono text-[#ff0000] rounded">
              <Award className="w-3.5 h-3.5 animate-bounce" />
              <span>Acesso Vitalício Liberado</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 shrink-0 flex flex-col gap-2">
          <div className="p-4 bg-[#111111] border border-[#ff0000]/15 rounded-lg flex flex-col gap-1 shadow-lg shadow-black/40">
            <p className="text-[10px] text-zinc-500 font-mono font-black tracking-widest uppercase mb-3 px-1">Navegação do Membro</p>
            
            <button
              onClick={() => setActiveTab("reader")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-extrabold uppercase tracking-wide transition duration-200 cursor-pointer ${
                activeTab === "reader"
                  ? "bg-[#ff0000] text-white shadow-[0_0_12px_rgba(255,0,0,0.25)]"
                  : "text-zinc-400 hover:text-white hover:bg-[#0c0c0c]"
              }`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>Leitor do Guia</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab("calculator")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-extrabold uppercase tracking-wide transition duration-200 cursor-pointer ${
                activeTab === "calculator"
                  ? "bg-[#ff0000] text-white shadow-[0_0_12px_rgba(255,0,0,0.25)]"
                  : "text-zinc-400 hover:text-white hover:bg-[#0c0c0c]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4" />
                <span>Calculadora de Blocos</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab("workouts")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-extrabold uppercase tracking-wide transition duration-200 cursor-pointer ${
                activeTab === "workouts"
                  ? "bg-[#ff0000] text-white shadow-[0_0_12px_rgba(255,0,0,0.25)]"
                  : "text-zinc-400 hover:text-white hover:bg-[#0c0c0c]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Dumbbell className="w-4 h-4" />
                <span>Planilha de Treinos</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab("grocery")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-extrabold uppercase tracking-wide transition duration-200 cursor-pointer ${
                activeTab === "grocery"
                  ? "bg-[#ff0000] text-white shadow-[0_0_12px_rgba(255,0,0,0.25)]"
                  : "text-zinc-400 hover:text-white hover:bg-[#0c0c0c]"
              }`}
            >
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                <span>Lista de Compras</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => setActiveTab("coach")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-extrabold uppercase tracking-wide transition duration-200 cursor-pointer ${
                activeTab === "coach"
                  ? "bg-[#ff0000] text-white shadow-[0_0_12px_rgba(255,0,0,0.25)]"
                  : "text-zinc-400 hover:text-white hover:bg-[#0c0c0c]"
              }`}
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>Falar com o Coach</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* Quick Stats widget */}
          <div className="p-4 bg-[#111111] border border-[#ff0000]/15 rounded-lg space-y-3 shadow-lg shadow-black/40">
            <p className="text-[10px] text-zinc-500 font-mono font-black tracking-widest uppercase px-1">Seu Progresso</p>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-2.5 bg-[#050505] border border-[#ff0000]/10 rounded">
                <p className="text-[10px] text-zinc-500 uppercase font-mono">Treinos</p>
                <p className="text-xs font-black text-[#ff0000] font-mono mt-0.5">
                  {Object.values(completedExercises).filter(Boolean).length} done
                </p>
              </div>
              <div className="p-2.5 bg-[#050505] border border-[#ff0000]/10 rounded">
                <p className="text-[10px] text-zinc-500 uppercase font-mono">Meta Água</p>
                <p className="text-xs font-black text-sky-500 font-mono mt-0.5">4.0 L</p>
              </div>
            </div>
            {userWeight && (
              <div className="p-2 bg-[#050505] border border-[#ff0000]/10 rounded flex justify-between items-center">
                <span className="text-[10px] text-zinc-500 uppercase font-mono px-1">Seu Bloco:</span>
                <span className="px-2.5 py-0.5 bg-[#ff0000] text-white text-[10px] font-black rounded font-mono uppercase">
                  Bloco {selectedBlock}
                </span>
              </div>
            )}
          </div>
        </aside>

        {/* Content Panel */}
        <main className="flex-1 bg-[#111111] border border-[#ff0000]/15 rounded-lg p-5 md:p-7 overflow-hidden flex flex-col shadow-2xl">
          {/* TAB 1: EBOOK READER */}
          {activeTab === "reader" && (
            <div className="space-y-6 flex flex-col h-full">
              {/* Header with Search */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#ff0000]/10 pb-5">
                <div>
                  <h2 className="font-display font-black text-2xl text-white tracking-tight uppercase">
                    Guia Leitor Interativo
                  </h2>
                  <p className="text-xs text-zinc-400">Navegue pelas 90 páginas do Protocolo Definição</p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar conteúdo no eBook..."
                    className="w-full pl-9 pr-4 py-1.5 bg-[#050505] border border-[#ff0000]/15 text-xs text-zinc-300 placeholder-zinc-500 rounded outline-none focus:border-[#ff0000] transition font-sans font-medium"
                  />
                </div>
              </div>

              {/* Reader Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 items-start">
                {/* Chapters Index */}
                <div className="lg:col-span-1 space-y-1 bg-[#0b0b0b] p-3 border border-[#ff0000]/10 rounded max-h-[500px] overflow-y-auto shadow-inner">
                  <p className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase font-black mb-2 px-2">Capítulos do Guia</p>
                  
                  <button
                    onClick={() => { setSelectedChapter("intro"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "intro" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    📖 Boas-Vindas & Autor
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter1"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter1" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    📅 Cap 1: Tabuleiro 90 Dias
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter2"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter2" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    🍗 Cap 2: Nutrição Sem Neura
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter3"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter3" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    🔄 Cap 3: Substituições
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter4"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter4" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    🏋️ Cap 4: Manual de Treino
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter5"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter5" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    ❤️ Cap 5: Cardio Estratégico
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter6"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter6" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    💊 Cap 6: Suplementação
                  </button>
                  <button
                    onClick={() => { setSelectedChapter("chapter7"); setSearchQuery(""); }}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition ${
                      selectedChapter === "chapter7" ? "bg-[#ff0000]/10 border-l-2 border-[#ff0000] text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    📈 Cap 7: Manter Resultados
                  </button>
                </div>

                {/* Chapter Display Panel */}
                <div className="lg:col-span-3 bg-[#0c0c0c] border border-[#ff0000]/10 p-5 rounded max-h-[500px] overflow-y-auto space-y-5">
                  {/* SEARCH FILTERING ACTIVE OVERRIDE */}
                  {searchQuery ? (
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-widest text-[#ff0000] mb-4">Resultado da busca por: "{searchQuery}"</h3>
                      <div className="space-y-4">
                        {/* We will filter a list of relevant rules, chapters or phases matching search query */}
                        {[
                          ...CHECKLIST_DAILY.map(c => ({ title: c.title, body: c.description })),
                          ...BRUNO_RULES.map(r => ({ title: r.title, body: r.desc })),
                          ...SUPPLEMENTS.map(s => ({ title: s.name, body: `${s.dose} - ${s.desc}` })),
                          { title: INTRODUCTION.title, body: INTRODUCTION.authorBio.text },
                          { title: KEEP_RESULTS.dietReversa.title, body: KEEP_RESULTS.dietReversa.desc },
                          { title: CARDIO_ZONES.title, body: `${CARDIO_ZONES.range}: ${CARDIO_ZONES.desc}` }
                        ]
                          .filter(item => 
                            item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.body.toLowerCase().includes(searchQuery.toLowerCase())
                          )
                          .map((item, idx) => (
                            <div key={idx} className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1">
                              <h4 className="text-sm font-bold text-white font-display">{item.title}</h4>
                              <p className="text-xs text-zinc-400 leading-relaxed whitespace-pre-line">{item.body}</p>
                            </div>
                          ))}
                        {/* If none matches */}
                        {![
                          ...CHECKLIST_DAILY.map(c => ({ title: c.title, body: c.description })),
                          ...BRUNO_RULES.map(r => ({ title: r.title, body: r.desc })),
                          ...SUPPLEMENTS.map(s => ({ title: s.name, body: `${s.dose} - ${s.desc}` })),
                          { title: INTRODUCTION.title, body: INTRODUCTION.authorBio.text },
                          { title: KEEP_RESULTS.dietReversa.title, body: KEEP_RESULTS.dietReversa.desc },
                          { title: CARDIO_ZONES.title, body: `${CARDIO_ZONES.range}: ${CARDIO_ZONES.desc}` }
                        ].some(item => 
                          item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.body.toLowerCase().includes(searchQuery.toLowerCase())
                        ) && (
                          <div className="text-center py-10 text-zinc-500 text-xs font-mono">
                            Nenhum parágrafo específico encontrado. Tente buscar termos como "creatina", "água", "LISS", "reversa", etc., ou pergunte diretamente ao Coach Bruno na aba correspondente!
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* INTRO PAGE */}
                      {selectedChapter === "intro" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              {INTRODUCTION.title}
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">Boas-vindas ao Protocolo 90 Dias</p>
                          </div>

                          <div className="space-y-3.5 text-zinc-300 text-sm leading-relaxed">
                            <p>Parabéns por tomar a decisão de mudar o seu corpo e a sua rotina nos próximos 90 dias. O <strong>Protocolo Definição 90 Dias</strong> não é um plano milagroso de internet, mas sim um método prático, direto ao ponto e desenhado para quem quer resultados reais sem precisar viver em função de dieta e treino.</p>
                            <p>Antes de darmos o primeiro passo, quero que você saiba quem está te guiando nessa jornada:</p>
                          </div>

                          {/* Author Bio */}
                          <div className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-3">
                            <p className="text-[10px] font-mono text-[#ff0000] uppercase tracking-widest font-black">O Especialista</p>
                            <h4 className="font-display font-black text-white text-base">{INTRODUCTION.authorBio.name}</h4>
                            <p className="text-xs text-zinc-400 leading-relaxed">{INTRODUCTION.authorBio.text}</p>
                            <ul className="grid grid-cols-2 gap-2 pt-2 text-xs text-zinc-300 font-medium">
                              {INTRODUCTION.authorBio.bulletPoints.map((b, i) => (
                                <li key={i} className="flex items-center gap-1.5">
                                  <span className="text-[#ff0000]">✔</span> {b}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* First Challenge */}
                          <div className="p-4 bg-[#ff0000]/5 border border-[#ff0000]/20 rounded space-y-3">
                            <h4 className="font-display font-bold text-[#ff0000] text-sm flex items-center gap-2">
                              📸 {INTRODUCTION.challenge.title}
                            </h4>
                            <p className="text-xs text-zinc-400 leading-relaxed">{INTRODUCTION.challenge.description}</p>
                            <ol className="list-decimal pl-5 text-xs text-zinc-300 space-y-1 font-medium">
                              {INTRODUCTION.challenge.steps.map((st, i) => (
                                <li key={i}>{st}</li>
                              ))}
                            </ol>
                            <p className="text-xs text-zinc-400 leading-relaxed font-semibold italic">{INTRODUCTION.challenge.footer}</p>
                          </div>
                        </div>
                      )}

                      {/* CHAPTER 1 */}
                      {selectedChapter === "chapter1" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 1: O Tabuleiro dos 90 Dias
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">As 3 fases da transformação</p>
                          </div>

                          <div className="space-y-3.5 text-zinc-300 text-sm leading-relaxed">
                            <p>Para transformar o seu corpo, você precisa entender que os próximos 90 dias não serão lineares. O processo de queima de gordura e definição muscular acontece em etapas estratégicas. Se você tentar queimar a largada usando todas as estratégias de uma vez, o seu metabolismo vai estagnar rápido.</p>
                            <p>Por isso, dividimos a sua jornada em 3 fases de 30 dias. Cada uma tem um objetivo claro.</p>
                          </div>

                          {/* Phases display */}
                          <div className="space-y-3">
                            {PHASES_DATA.map((ph, idx) => (
                              <div key={idx} className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1.5">
                                <span className="text-[10px] text-[#ff0000] font-mono uppercase font-black">{ph.name}</span>
                                <h4 className="font-display font-black text-white text-sm uppercase">{ph.title}</h4>
                                <p className="text-xs text-zinc-400 leading-relaxed font-semibold">{ph.focus}</p>
                                <p className="text-xs text-zinc-400 leading-relaxed">{ph.description}</p>
                                <p className="text-[10px] text-zinc-500 font-mono italic">Cardio sugerido: {ph.cardio}</p>
                              </div>
                            ))}
                          </div>

                          {/* Daily Checklist */}
                          <div className="p-4 bg-[#111111] border border-[#ff0000]/15 rounded space-y-3">
                            <h4 className="font-display font-black text-white text-sm uppercase tracking-wider">📋 O Checklist do Sucesso Diário</h4>
                            <p className="text-xs text-zinc-400">Cumpra essas 4 metas diárias invisíveis:</p>
                            <div className="space-y-3">
                              {CHECKLIST_DAILY.map((c, i) => (
                                <div key={i} className="space-y-0.5">
                                  <p className="text-xs font-semibold text-white font-display">• {c.title}</p>
                                  <p className="text-xs text-zinc-400 leading-normal pl-2">{c.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* CHAPTER 2 */}
                      {selectedChapter === "chapter2" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 2: Nutrição Sem Neura
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">O Cardápio Prático e Regras de Ouro</p>
                          </div>

                          <p className="text-sm text-zinc-300 leading-relaxed">
                            Para queimar gordura e desenhar os músculos, o seu corpo precisa de um déficit calórico controlado e da quantidade certa de proteínas para segurar a massa magra. O plano foi predefinido em <strong>3 blocos de peso</strong>:
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {NUTRITION_BLOCKS.map((blk, idx) => (
                              <div key={idx} className="p-3 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1">
                                <span className="px-2 py-0.5 bg-[#ff0000]/10 border border-[#ff0000]/30 text-[#ff0000] text-[10px] font-black rounded font-mono uppercase">{blk.name}</span>
                                <p className="text-xs text-zinc-400 leading-relaxed pt-1">{blk.desc}</p>
                              </div>
                            ))}
                          </div>

                          <div className="flex gap-2 justify-center py-2">
                            <button
                              onClick={() => setActiveTab("calculator")}
                              className="px-4 py-2 bg-[#ff0000] hover:bg-[#e60000] text-white text-xs font-black uppercase rounded transition duration-200 cursor-pointer shadow-[0_0_15px_rgba(255,0,0,0.2)] hover:shadow-[0_0_25px_rgba(255,0,0,0.4)]"
                            >
                              Ver Cardápios Completos na Calculadora
                            </button>
                          </div>

                          {/* Rules and Hacks */}
                          <div className="space-y-3">
                            {BRUNO_RULES.map((ru, idx) => (
                              <div key={idx} className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1.5">
                                <h4 className="font-display font-black text-white text-sm uppercase">{ru.title}</h4>
                                <p className="text-xs text-zinc-300 whitespace-pre-line leading-relaxed">{ru.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CHAPTER 3 */}
                      {selectedChapter === "chapter3" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 3: Tabela de Substituições
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">Como variar os alimentos sem errar a porção</p>
                          </div>

                          <p className="text-sm text-zinc-300 leading-relaxed">
                            Para manter o plano sustentável a longo prazo, você pode variar os alimentos trocando um pelo outro do mesmo grupo na proporção correta:
                          </p>

                          {/* Proteins Substitutions */}
                          <div className="space-y-4">
                            <h4 className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-black">1. Grupo das Proteínas</h4>
                            <div className="space-y-3">
                              {SUBSTITUTIONS_PROTEINS.map((sub, i) => (
                                <div key={i} className="p-3.5 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1.5">
                                  <p className="text-xs font-bold text-white font-display">Substituindo <span className="text-[#ff0000]">{sub.original}</span> por:</p>
                                  <ul className="list-disc pl-5 text-xs text-zinc-400 space-y-0.5 font-medium">
                                    {sub.options.map((opt, j) => (
                                      <li key={j}>{opt}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Carbs Substitutions */}
                          <div className="space-y-4">
                            <h4 className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-black">2. Grupo dos Carboidratos</h4>
                            <div className="space-y-3">
                              {SUBSTITUTIONS_CARBS.map((sub, i) => (
                                <div key={i} className="p-3.5 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1.5">
                                  <p className="text-xs font-bold text-white font-display">Substituindo <span className="text-[#ff0000]">{sub.original}</span> por:</p>
                                  <ul className="list-disc pl-5 text-xs text-zinc-400 space-y-0.5 font-medium">
                                    {sub.options.map((opt, j) => (
                                      <li key={j}>{opt}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                                        {/* CHAPTER 4 */}
                      {selectedChapter === "chapter4" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 4: O Manual de Treino
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">Musculação de alta intensidade ABCD</p>
                          </div>

                          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
                            <p>A musculação avisa ao seu cérebro que a massa muscular é necessária, forçando o organismo a utilizar gordura estocada para queimar como energia primária.</p>
                            <p>A divisão oficial de treinos segue o plano **ABCD**. Com o controle de cadência: descida lenta (2 a 3 segundos), subida explosiva.</p>
                          </div>

                          <div className="flex gap-2 justify-center py-1">
                            <button
                              onClick={() => setActiveTab("workouts")}
                              className="px-4 py-2 bg-[#ff0000] hover:bg-[#e60000] text-white text-xs font-black uppercase rounded transition duration-200 cursor-pointer shadow-[0_0_15px_rgba(255,0,0,0.2)] hover:shadow-[0_0_25px_rgba(255,0,0,0.4)]"
                            >
                              Ver Planilha Completa de Treinos Interativos
                            </button>
                          </div>
                        </div>
                      )}

                      {/* CHAPTER 5 */}
                      {selectedChapter === "chapter5" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 5: Cardio Estratégico
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">Cardio LISS vs HIIT e Cronograma Evolutivo</p>
                          </div>

                          <div className="p-4 bg-[#111111] border border-[#ff0000]/15 rounded space-y-3">
                            <h4 className="font-display font-bold text-[#ff0000] text-sm">{CARDIO_ZONES.title}</h4>
                            <p className="text-base font-mono font-black text-white">{CARDIO_ZONES.range}</p>
                            <p className="text-xs text-zinc-400 leading-relaxed">{CARDIO_ZONES.desc}</p>
                            <p className="text-xs text-zinc-400 italic font-semibold">{CARDIO_ZONES.tip}</p>
                          </div>

                          <div className="space-y-4">
                            <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-black">Métodos de Cardio</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {CARDIO_TYPES.map((type, i) => (
                                <div key={i} className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-1.5">
                                  <h5 className="font-display font-bold text-white text-sm">{type.name}</h5>
                                  <p className="text-xs text-zinc-400 leading-relaxed">{type.desc}</p>
                                  {type.example && <p className="text-xs text-zinc-500 italic">Exemplo: {type.example}</p>}
                                  <p className="text-xs text-red-400 leading-relaxed font-semibold">Por que funciona: {type.why}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* CHAPTER 6 */}
                      {selectedChapter === "chapter6" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 6: Guia de Suplementação Eficiente
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">O Trio de Ouro da performance</p>
                          </div>

                          <p className="text-sm text-zinc-300 leading-relaxed">
                            A suplementação serve para otimizar os seus resultados e trazer praticidade, funcionando como aliada no protocolo:
                          </p>

                          <div className="space-y-4">
                            {SUPPLEMENTS.map((sup, idx) => (
                              <div key={idx} className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-2">
                                <h4 className="font-display font-black text-white text-sm uppercase">{sup.name}</h4>
                                <p className="text-xs text-[#ff0000] font-mono font-black">Dose Recomendada: {sup.dose}</p>
                                <p className="text-xs text-zinc-400 leading-relaxed">{sup.desc}</p>
                                {sup.alternative && (
                                  <p className="text-xs text-green-400 bg-green-500/5 p-2 border border-green-500/10 rounded mt-2 leading-relaxed">
                                    🌱 {sup.alternative}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CHAPTER 7 */}
                      {selectedChapter === "chapter7" && (
                        <div className="space-y-6">
                          <div className="border-b border-[#ff0000]/10 pb-4">
                            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                              Capítulo 7: Como Manter os Resultados
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono">Consolidação e Dieta Reversa</p>
                          </div>

                          <div className="p-4 bg-[#ff0000]/5 border border-[#ff0000]/20 rounded space-y-2">
                            <h4 className="font-display font-bold text-[#ff0000] text-sm">{KEEP_RESULTS.title}</h4>
                            <p className="text-xs text-zinc-400 leading-relaxed">{KEEP_RESULTS.intro}</p>
                          </div>

                          <div className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-2.5">
                            <h4 className="font-display font-black text-white text-sm uppercase">{KEEP_RESULTS.dietReversa.title}</h4>
                            <p className="text-xs text-zinc-400 leading-relaxed">{KEEP_RESULTS.dietReversa.desc}</p>
                            <p className="text-xs text-zinc-300 font-medium leading-relaxed">{KEEP_RESULTS.dietReversa.weeks13_14}</p>
                            <p className="text-xs text-zinc-300 font-medium leading-relaxed">{KEEP_RESULTS.dietReversa.cardioAdjust}</p>
                          </div>

                          <div className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-3">
                            <h4 className="font-display font-black text-white text-sm uppercase">{KEEP_RESULTS.lifestyle.title}</h4>
                            <ul className="list-disc pl-5 text-xs text-zinc-400 space-y-1.5 font-medium">
                              {KEEP_RESULTS.lifestyle.points.map((p, idx) => (
                                <li key={idx}>{p}</li>
                              ))}
                            </ul>
                            <p className="text-xs text-zinc-300 font-semibold italic pt-2">{KEEP_RESULTS.lifestyle.footer}</p>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CALCULATOR */}
          {activeTab === "calculator" && (
            <div className="space-y-6 flex flex-col h-full">
              <div>
                <h2 className="font-display font-black text-2xl text-white tracking-tight uppercase">
                  Calculadora de Blocos Nutricionais
                </h2>
                <p className="text-xs text-zinc-400">Insira seu peso para saber seu Bloco e visualizar suas refeições</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {/* Weight Input Box */}
                <div className="p-5 bg-[#111111] border border-[#ff0000]/10 rounded space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 font-mono uppercase mb-2">Digite seu Peso Atual (kg)</label>
                    <input
                      type="number"
                      value={userWeight}
                      onChange={handleWeightChange}
                      placeholder="Ex: 78"
                      className="w-full px-4 py-3 bg-black border border-[#ff0000]/10 focus:border-[#ff0000] text-white placeholder-zinc-600 rounded text-sm outline-none transition font-mono font-bold"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] text-zinc-500 font-mono uppercase">Seleção de Bloco Ativo</p>
                    <div className="flex flex-col gap-2">
                      {NUTRITION_BLOCKS.map((blk) => (
                        <button
                          key={blk.id}
                          type="button"
                          onClick={() => setSelectedBlock(blk.id as any)}
                          className={`w-full text-left p-3.5 border rounded transition duration-200 ${
                            selectedBlock === blk.id
                              ? "bg-[#ff0000]/5 border-[#ff0000] text-white"
                              : "border-[#ff0000]/10 text-zinc-400 hover:text-white hover:bg-[#111111]/80"
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-black text-xs uppercase font-mono">{blk.name}</span>
                            {selectedBlock === blk.id && <Check className="w-4 h-4 text-[#ff0000]" />}
                          </div>
                          <p className="text-[10px] leading-relaxed text-zinc-400">{blk.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Diet Type Selector */}
                  <div className="space-y-2">
                    <p className="text-[10px] text-zinc-500 font-mono uppercase">Tipo de Alimentação</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDietType("traditional")}
                        className={`py-2 px-3 text-xs font-black uppercase rounded border transition duration-200 cursor-pointer ${
                          dietType === "traditional"
                            ? "bg-[#ff0000] border-[#ff0000] text-white shadow-[0_0_15px_rgba(255,0,0,0.15)]"
                            : "border-[#ff0000]/10 text-zinc-400 hover:text-white"
                        }`}
                      >
                        Tradicional
                      </button>
                      <button
                        type="button"
                        onClick={() => setDietType("vegan")}
                        className={`py-2 px-3 text-xs font-black uppercase rounded border transition duration-200 cursor-pointer ${
                          dietType === "vegan"
                            ? "bg-[#ff0000] border-[#ff0000] text-white shadow-[0_0_15px_rgba(255,0,0,0.15)]"
                            : "border-[#ff0000]/10 text-zinc-400 hover:text-white"
                        }`}
                      >
                        Vegana
                      </button>
                    </div>
                  </div>
                </div>

                {/* Meal Plan Display */}
                <div className="md:col-span-2 bg-[#111111] border border-[#ff0000]/10 p-5 rounded space-y-4">
                  <div className="flex justify-between items-center border-b border-[#ff0000]/10 pb-3">
                    <h3 className="font-display font-black text-sm text-white uppercase tracking-wide">
                      Refeições Sugeridas • {selectedBlock === "P" ? "Bloco P" : selectedBlock === "M" ? "Bloco M" : "Bloco G"} ({dietType === "traditional" ? "Tradicional" : "Vegana"})
                    </h3>
                    <span className="px-2.5 py-0.5 bg-[#ff0000]/10 border border-[#ff0000]/20 text-[#ff0000] text-[10px] font-mono rounded uppercase font-black">
                      Calculado
                    </span>
                  </div>

                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                    {dietType === "traditional" ? (
                      MEALS_TRADITIONAL.map((meal, idx) => (
                        <div key={idx} className="p-3.5 bg-black border border-[#ff0000]/5 hover:border-[#ff0000]/20 rounded space-y-1.5 transition duration-200">
                          <h4 className="text-xs font-black text-white uppercase font-display tracking-wider">{idx + 1}. {meal.name}</h4>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans font-medium">
                            {selectedBlock === "P" ? meal.blocoP : selectedBlock === "M" ? meal.blocoM : meal.blocoG}
                          </p>
                        </div>
                      ))
                    ) : (
                      MEALS_VEGAN.map((meal, idx) => (
                        <div key={idx} className="p-3.5 bg-black border border-[#ff0000]/5 hover:border-[#ff0000]/20 rounded space-y-1.5 transition duration-200">
                          <h4 className="text-xs font-black text-white uppercase font-display tracking-wider">{idx + 1}. {meal.name}</h4>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans font-medium">
                            {meal.detail}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-3.5 bg-black border border-[#ff0000]/10 rounded flex items-start gap-2.5 text-[10px] text-zinc-500 leading-normal font-sans">
                    <ShieldCheck className="w-4 h-4 text-[#ff0000] shrink-0 mt-0.5" />
                    <p>
                      <strong>Regra do prato (Metade Vegetal)</strong>: No almoço e no jantar, preencha metade do prato com brócolis, alface, abobrinha, couve-flor ou repolho. Eles darão saciedade máxima sem explodir as calorias do plano.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WORKOUTS */}
          {activeTab === "workouts" && (
            <div className="space-y-6 flex flex-col h-full">
              {/* Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#ff0000]/10 pb-4">
                <div>
                  <h2 className="font-display font-black text-2xl text-white tracking-wide uppercase">
                    Planilha de Treinos ABCD
                  </h2>
                  <p className="text-xs text-zinc-400">Gerencie suas séries, repetições, técnicas avançadas e tempo de descanso</p>
                </div>

                {/* Rest Timer Widget */}
                <div className="p-3.5 bg-[#111111] border border-[#ff0000]/10 rounded flex items-center gap-4 shadow-[0_0_15px_rgba(255,0,0,0.05)]">
                  <div className="text-center shrink-0">
                    <p className="text-[8px] text-zinc-500 font-mono uppercase font-bold">Descanso</p>
                    <p className="text-lg font-mono font-black text-white">{timerSeconds}s</p>
                  </div>
                  <div className="flex gap-1.5">
                    {isTimerRunning ? (
                      <button
                        onClick={() => setIsTimerRunning(false)}
                        className="p-1.5 bg-[#ff0000]/10 border border-[#ff0000]/20 hover:bg-[#ff0000]/20 text-white rounded transition duration-200 cursor-pointer"
                      >
                        <Pause className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsTimerRunning(true)}
                        className="p-1.5 bg-[#ff0000] hover:bg-[#e60000] text-white rounded transition duration-200 cursor-pointer shadow-[0_0_10px_rgba(255,0,0,0.2)]"
                      >
                        <Play className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setIsTimerRunning(false);
                        setTimerSeconds(timerInitial);
                      }}
                      className="p-1.5 bg-black border border-[#ff0000]/10 hover:border-[#ff0000]/30 hover:bg-[#111111] text-zinc-300 rounded transition duration-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => startTimer(60)}
                      className="px-2 py-1 bg-black border border-[#ff0000]/10 hover:bg-[#ff0000]/10 text-[10px] text-zinc-300 font-bold rounded font-mono transition duration-200 cursor-pointer"
                    >
                      60s
                    </button>
                    <button
                      onClick={() => startTimer(45)}
                      className="px-2 py-1 bg-black border border-[#ff0000]/10 hover:bg-[#ff0000]/10 text-[10px] text-zinc-300 font-bold rounded font-mono transition duration-200 cursor-pointer"
                    >
                      45s
                    </button>
                  </div>
                </div>
              </div>

              {/* Phase and Day selection Row */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                {/* Phase Selection */}
                <div className="flex gap-2">
                  {WORKOUT_PHASES.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setCurrentPhaseIdx(idx);
                        // Reset timer default based on phase (Fase 3 uses 45s, Fase 1 & 2 use 60s)
                        const defaultSecs = idx === 2 ? 45 : 60;
                        setTimerInitial(defaultSecs);
                        setTimerSeconds(defaultSecs);
                        setIsTimerRunning(false);
                      }}
                      className={`px-3 py-1.5 text-xs font-black uppercase rounded border transition duration-200 cursor-pointer ${
                        currentPhaseIdx === idx
                          ? "bg-[#ff0000] border-[#ff0000] text-white shadow-[0_0_15px_rgba(255,0,0,0.15)]"
                          : "border-[#ff0000]/10 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {p.weeks}
                    </button>
                  ))}
                </div>

                {/* Day Selection */}
                <div className="flex gap-1.5">
                  {(["A", "B", "C", "D"] as const).map((letter) => (
                    <button
                      key={letter}
                      onClick={() => setCurrentWorkoutLetter(letter)}
                      className={`w-9 h-9 flex items-center justify-center text-xs font-black rounded border transition duration-200 cursor-pointer ${
                        currentWorkoutLetter === letter
                          ? "bg-[#ff0000]/5 border-[#ff0000] text-[#ff0000] shadow-[0_0_10px_rgba(255,0,0,0.1)]"
                          : "border-[#ff0000]/10 text-zinc-400 hover:text-white hover:bg-zinc-950"
                      }`}
                    >
                      T.{letter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Workout detail */}
              {(() => {
                const phase = WORKOUT_PHASES[currentPhaseIdx];
                const workout = phase.workouts.find(w => w.letter === currentWorkoutLetter)!;
                return (
                  <div className="flex-1 bg-[#111111] border border-[#ff0000]/10 rounded overflow-hidden flex flex-col">
                    {/* Focus info */}
                    <div className="p-4 bg-black border-b border-[#ff0000]/10 flex justify-between items-center flex-wrap gap-2">
                      <div>
                        <span className="text-[9px] font-mono text-[#ff0000] uppercase font-black">{phase.name}</span>
                        <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">{workout.title}</h3>
                      </div>
                      <p className="text-[10px] text-zinc-500 max-w-sm leading-normal">{phase.description}</p>
                    </div>

                    {/* Exercises List */}
                    <div className="flex-1 overflow-y-auto max-h-[280px]">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-black border-b border-[#ff0000]/10 text-[10px] font-mono text-zinc-500 uppercase">
                            <th className="p-3 w-10 text-center">Status</th>
                            <th className="p-3">Exercício</th>
                            <th className="p-3">Séries e Repetições</th>
                            <th className="p-3 w-12 text-center">Rest</th>
                          </tr>
                        </thead>
                        <tbody>
                          {workout.exercises.map((ex, index) => {
                            const uniqueId = `${phase.weeks}-${workout.letter}-${index}`;
                            const isDone = !!completedExercises[uniqueId];
                            return (
                              <tr 
                                key={index} 
                                className={`border-b border-[#ff0000]/5 hover:bg-black/30 transition ${isDone ? "opacity-40" : ""}`}
                              >
                                <td className="p-3 text-center">
                                  <button
                                    onClick={() => {
                                      setCompletedExercises(prev => ({
                                        ...prev,
                                        [uniqueId]: !isDone
                                      }));
                                    }}
                                    className="p-1 text-zinc-400 hover:text-[#ff0000] transition inline-block cursor-pointer"
                                  >
                                    {isDone ? (
                                      <CheckSquare className="w-4 h-4 text-[#ff0000]" />
                                    ) : (
                                      <Square className="w-4 h-4" />
                                    )}
                                  </button>
                                </td>
                                <td className="p-3 font-semibold text-white font-display">
                                  {ex.name}
                                </td>
                                <td className="p-3 text-zinc-400 font-mono font-medium">
                                  {ex.setsReps}
                                </td>
                                <td className="p-3 text-center">
                                  <button
                                    onClick={() => startTimer(currentPhaseIdx === 2 ? 45 : 60)}
                                    className="p-1.5 bg-black hover:bg-[#ff0000]/10 border border-[#ff0000]/5 hover:border-[#ff0000]/30 text-zinc-400 hover:text-[#ff0000] rounded transition cursor-pointer"
                                  >
                                    <Clock className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 4: GROCERY */}
          {activeTab === "grocery" && (
            <div className="space-y-6 flex flex-col h-full">
              {/* Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#ff0000]/10 pb-4">
                <div>
                  <h2 className="font-display font-black text-2xl text-white tracking-wide uppercase">
                    Lista de Compras Prática
                  </h2>
                  <p className="text-xs text-zinc-400">Verifique os itens sugeridos pelo Bruno e adicione seus próprios complementos</p>
                </div>
              </div>

              {/* Add Custom Grocery Item form */}
              <form onSubmit={addGroceryItem} className="flex gap-2 bg-[#111111] p-3.5 border border-[#ff0000]/10 rounded">
                <input
                  type="text"
                  value={newGroceryItem}
                  onChange={(e) => setNewGroceryItem(e.target.value)}
                  placeholder="Adicionar item customizado (ex: Whey Isolado Morango)..."
                  className="flex-1 px-3 py-2 bg-black border border-[#ff0000]/10 text-xs text-white placeholder-zinc-500 rounded outline-none focus:border-[#ff0000] transition font-sans"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#ff0000] hover:bg-[#e60000] text-white text-xs font-black uppercase rounded transition duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 shadow-[0_0_10px_rgba(255,0,0,0.15)]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar</span>
                </button>
              </form>

              {/* Three category columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1 overflow-y-auto pr-1 max-h-[350px]">
                {/* Proteins */}
                <div className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-3">
                  <h4 className="text-xs font-black text-white uppercase font-display border-b border-[#ff0000]/10 pb-2">🍗 Proteínas / Laticínios</h4>
                  <div className="space-y-2">
                    {GROCERY_LIST.proteins.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => toggleGroceryChecked(item)}
                        className="w-full flex items-center gap-2.5 text-left text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                      >
                        {groceryChecked[item] ? (
                          <CheckSquare className="w-4 h-4 text-[#ff0000] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-zinc-700 shrink-0" />
                        )}
                        <span className={groceryChecked[item] ? "line-through text-zinc-500 font-medium" : "font-medium"}>{item}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Carbs */}
                <div className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-3">
                  <h4 className="text-xs font-black text-white uppercase font-display border-b border-[#ff0000]/10 pb-2">🥔 Carboidratos / Fibras</h4>
                  <div className="space-y-2">
                    {GROCERY_LIST.carbs.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => toggleGroceryChecked(item)}
                        className="w-full flex items-center gap-2.5 text-left text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                      >
                        {groceryChecked[item] ? (
                          <CheckSquare className="w-4 h-4 text-[#ff0000] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-zinc-700 shrink-0" />
                        )}
                        <span className={groceryChecked[item] ? "line-through text-zinc-500 font-medium" : "font-medium"}>{item}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fats and Custom items */}
                <div className="p-4 bg-[#111111] border border-[#ff0000]/10 rounded space-y-3">
                  <h4 className="text-xs font-black text-white uppercase font-display border-b border-[#ff0000]/10 pb-2">🍳 Gorduras & Personalizados</h4>
                  <div className="space-y-2">
                    {GROCERY_LIST.fats.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => toggleGroceryChecked(item)}
                        className="w-full flex items-center gap-2.5 text-left text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                      >
                        {groceryChecked[item] ? (
                          <CheckSquare className="w-4 h-4 text-[#ff0000] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-zinc-700 shrink-0" />
                        )}
                        <span className={groceryChecked[item] ? "line-through text-zinc-500 font-medium" : "font-medium"}>{item}</span>
                      </button>
                    ))}

                    {/* Custom List divider */}
                    {customGroceries.length > 0 && <div className="border-t border-[#ff0000]/10 my-2 pt-2"></div>}

                    {/* Custom Items rendering */}
                    {customGroceries.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-1.5 text-left text-xs">
                        <button
                          onClick={() => toggleGroceryChecked(item)}
                          className="flex-1 flex items-center gap-2.5 text-zinc-300 hover:text-white transition cursor-pointer"
                        >
                          {groceryChecked[item] ? (
                            <CheckSquare className="w-4 h-4 text-[#ff0000] shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-zinc-700 shrink-0" />
                          )}
                          <span className={groceryChecked[item] ? "line-through text-zinc-500 font-medium" : "font-medium"}>{item}</span>
                        </button>
                        <button
                          onClick={() => removeGroceryItem(idx)}
                          className="p-1 text-zinc-600 hover:text-[#ff0000] transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: COACH INTERACTIVE CHAT */}
          {activeTab === "coach" && (
            <div className="space-y-4 flex flex-col h-full">
              <div>
                <h2 className="font-display font-black text-2xl text-white tracking-wide uppercase">
                  Suporte AI Coach Gagliardi
                </h2>
                <p className="text-xs text-zinc-400">Tire dúvidas sobre o Protocolo 90 Dias com o autor e especialista</p>
              </div>

              <div className="flex-1 min-h-[450px]">
                <AiCoach />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Premium Member Footer */}
      <footer className="bg-black border-t border-[#ff0000]/10 py-6 mt-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-zinc-500 text-xs font-mono space-y-1">
          <p>© 2026 BG Consultoria Fitness • Todos os direitos reservados.</p>
          <p>O Protocolo de 90 Dias é um produto de orientação educacional. Sempre consulte um especialista antes de iniciar treinos intensos.</p>
        </div>
      </footer>
    </div>
  );
}
