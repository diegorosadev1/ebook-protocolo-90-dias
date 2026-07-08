import React from "react";
import { Trophy } from "lucide-react";

interface WhatYouGetSectionProps {
  onBuyClick: () => void;
}

export default function WhatYouGetSection({ onBuyClick }: WhatYouGetSectionProps) {
  const elements = [
    "✓ Ebook PDF de 15 Páginas de Alta Definição",
    "✓ Planilha de Treinos ABCD de Alta Intensidade",
    "✓ Nutrição Sem Neura (O Cardápio Prático)",
    "✓ A Tabela de Substituições Inteligentes",
    "✓ Cardio Estratégico (Acelerando a Queima)",
    "✓ Guia de Suplementação Eficiente",
    "✓ Como Manter os Resultados Após os 90 Dias"
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-bold">Entrega</span>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase leading-none">
          Tudo o que você recebe <span className="text-[#ff0000]">imediatamente</span>
        </h2>
        <div className="w-16 h-0.5 bg-[#ff0000] mx-auto mt-2 rounded-full" />
      </div>

      {/* Large Card Box */}
      <div className="p-8 bg-[#111111] border border-[#ff0000]/20 rounded-lg shadow-[0_0_25px_rgba(255,0,0,0.05)] relative overflow-hidden">
        {/* Absolute badge */}
        <div className="absolute top-6 right-6 flex items-center gap-1 px-3 py-1 bg-[#ff0000] border border-red-500 rounded text-[9px] font-mono tracking-widest uppercase font-black text-white">
          <Trophy className="w-3 h-3" />
          <span>Full Pack</span>
        </div>

        <h3 className="font-display font-black text-white text-xl sm:text-2xl uppercase tracking-wider mb-6">Acesso Completo Vitalício</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-xs sm:text-sm text-zinc-300 font-bold mb-6">
          {elements.map((bullet, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span className="text-[#ff0000] font-black shrink-0">✓</span>
              <span>{bullet.substring(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#ff0000]/10 pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-zinc-500 leading-normal max-w-sm">
            A entrega do material digital é 100% digital e liberada na hora.
          </p>
          <button
            onClick={onBuyClick}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#ff0000] hover:bg-[#e60000] text-white font-black text-xs uppercase tracking-widest rounded transition duration-300 shadow-[0_0_15px_rgba(255,0,0,0.3)] hover:shadow-[0_0_25px_rgba(255,0,0,0.5)] cursor-pointer"
          >
            QUERO ESTE PROTOCOLO
          </button>
        </div>
      </div>
    </section>
  );
}
