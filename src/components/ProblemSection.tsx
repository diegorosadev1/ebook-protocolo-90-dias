import React from "react";
import { UtensilsCrossed, ClipboardList, Dumbbell, TrendingDown } from "lucide-react";

export default function ProblemSection() {
  const cards = [
    {
      Icon: UtensilsCrossed,
      title: "Dietas confusas",
      desc: "Você já tentou várias dietas encontradas na internet, mas nenhuma trouxe resultados duradouros. Cada pessoa segue um caminho diferente e você acaba desistindo antes de ver mudanças."
    },
    {
      Icon: ClipboardList,
      title: "Falta de planejamento",
      desc: "Sem um plano alimentar organizado, fica difícil manter consistência. Você come o que é mais fácil no momento e perde o controle da alimentação."
    },
    {
      Icon: Dumbbell,
      title: "Treinos sem direção",
      desc: "Você treina, mas não sabe exatamente quais exercícios fazer, quantas séries executar ou como evoluir ao longo das semanas para acelerar seus resultados."
    },
    {
      Icon: TrendingDown,
      title: "Sem definição muscular",
      desc: "Mesmo treinando há meses, o espelho continua mostrando pouca evolução porque falta um método completo que une alimentação, treino e estratégia."
    }
  ];

  return (
    <section id="problema" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-black">O PROBLEMA</span>
        <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase leading-[1.1] text-center">
          Você tenta emagrecer.<br />
          Mas não consegue <span className="text-[#ff0000] text-glow-red">transformar seu corpo?</span>
        </h2>
        <div className="w-16 h-1 bg-[#ff0000] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(255,0,0,0.5)]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {cards.map((card, idx) => {
          const CardIcon = card.Icon;
          return (
            <div
              key={idx}
              className="p-8 bg-[#121212] border border-[#ff0000]/25 rounded-lg text-left space-y-5 transition-all duration-[250ms] shadow-[0_10px_35px_rgba(0,0,0,0.9),0_0_20px_rgba(255,0,0,0.08)] hover:scale-[1.02] hover:border-[#ff0000]/45 hover:shadow-[0_10px_35px_rgba(0,0,0,0.9),0_0_30px_rgba(255,0,0,0.18)] flex flex-col justify-between cursor-default"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 flex items-center justify-center bg-black border border-[#ff0000]/45 rounded-md shadow-[0_0_15px_rgba(255,0,0,0.35)] text-[#ff0000] transition-all duration-[250ms]">
                  <CardIcon className="w-5 h-5 filter drop-shadow-[0_0_4px_rgba(255,0,0,0.6)]" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-black text-white text-lg sm:text-xl uppercase tracking-wider">{card.title}</h4>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">{card.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
