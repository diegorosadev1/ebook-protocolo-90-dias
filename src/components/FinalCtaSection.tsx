import React from "react";
import { Flame } from "lucide-react";
import ebookCover from "../assets/images/ebook_cover.jpeg";

interface FinalCtaSectionProps {
  onBuyClick: () => void;
  productPrice: number;
}

export default function FinalCtaSection({
  onBuyClick,
  productPrice,
}: FinalCtaSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8 border-t border-[#ff0000]/10">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 bg-[#ff0000]/10 border border-[#ff0000]/20 text-[#ff0000] rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
          <Flame className="w-6 h-6 text-glow-red" />
        </div>

        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight uppercase leading-none">
          A decisão que separa você do shape que você{" "}
          <span className="text-[#ff0000] text-glow-red">sempre quis.</span>
        </h2>

        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-medium">
          Em 90 dias você pode estar com o corpo transformado, vascularizado,
          com o abdômen aparente e a autoestima inabalável. Ou pode continuar
          reclamando que não sabe por onde começar. A escolha é sua.
        </p>
      </div>

      {/* Large Mockup and Button final */}
      <div className="flex flex-col items-center justify-center gap-6 max-w-sm mx-auto">
        {/* Minimal Mockup cover representation */}
        <div
          onClick={onBuyClick}
          className="relative w-56 sm:w-64 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:rotate-1 shadow-[0_25px_60px_rgba(0,0,0,.6)]"
        >
          <img
            src={ebookCover}
            alt="Ebook Protocolo Definição 90 Dias"
            className="w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />

          {/* Glow */}
          <div className="absolute inset-0 rounded-xl border border-red-500/20 pointer-events-none" />

          {/* Reflexo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
        </div>

        <button
          onClick={onBuyClick}
          className="w-full py-4 bg-[#ff0000] hover:bg-[#e60000] text-white font-black text-sm uppercase tracking-widest rounded transition duration-300 shadow-[0_0_20px_rgba(255,0,0,0.35)] hover:shadow-[0_0_30px_rgba(255,0,0,0.55)] hover:scale-[1.01] cursor-pointer"
        >
          SIM, QUERO COMEÇAR AGORA
        </button>
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
          Apenas R$ {productPrice.toFixed(2).replace(".", ",")}
        </p>
      </div>
    </section>
  );
}
