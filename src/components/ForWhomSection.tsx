import React from "react";
import { Check } from "lucide-react";

export default function ForWhomSection() {
  const bullets = [
    "✓ Quer emagrecer de forma definitiva",
    "✓ Busca definição muscular aparente",
    "✓ Não sabe como montar sua própria dieta",
    "✓ Prefere um plano passo a passo pronto"
  ];

  return (
    <section className="bg-[#0b0b0b] border-y border-[#ff0000]/10 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-bold">Público</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase leading-none">
            Para quem foi feito este eBook?
          </h2>
          <div className="w-16 h-0.5 bg-[#ff0000] mx-auto mt-2 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bullets.map((bulletText, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#111111] border border-[#ff0000]/15 rounded-lg flex items-center gap-3 hover:border-[#ff0000]/30 transition duration-300"
            >
              <div className="w-6 h-6 bg-[#ff0000]/10 border border-[#ff0000]/20 text-[#ff0000] rounded-full flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span className="text-zinc-300 text-xs sm:text-sm font-black uppercase font-display tracking-wide">
                {bulletText.substring(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
