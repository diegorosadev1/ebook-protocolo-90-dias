import React from "react";

interface OfferSectionProps {
  onBuyClick: () => void;
  productPrice: number;
}

export default function OfferSection({ onBuyClick, productPrice }: OfferSectionProps) {
  return (
    <section className="bg-[#ff0000] py-16 text-white relative overflow-hidden text-center space-y-8 border-y border-[#ff0000]/30">
      {/* Subtle graphic effects inside red background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:20px_20px] opacity-10" />

      <div className="relative z-10 max-w-xl mx-auto space-y-4 px-4">
        <span className="px-3 py-1 bg-black text-white font-mono font-extrabold text-[9px] tracking-widest rounded uppercase inline-block">Oferta Especial e Limitada</span>
        
        <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-none uppercase italic">
          PROTOCOLO DEFINIÇÃO 90 DIAS
        </h2>

        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white/70 line-through">De R$ 97,00</p>
          <p className="text-sm uppercase tracking-wide font-black text-white/90">Por apenas</p>
          <p className="text-5xl sm:text-6xl font-black font-display tracking-tight text-white flex items-center justify-center gap-1">
            <span className="text-xl font-bold font-sans">R$</span> {productPrice.toFixed(2).replace(".", ",")}
          </p>
        </div>

        {/* Huge Button */}
        <button
          onClick={onBuyClick}
          className="w-full py-4.5 bg-black hover:bg-zinc-900 text-white font-black text-sm uppercase tracking-widest rounded transition duration-300 shadow-2xl hover:scale-[1.01] cursor-pointer"
        >
          QUERO COMEÇAR AGORA
        </button>

        <div className="flex justify-center items-center gap-4 text-[10px] font-bold text-white/70 uppercase font-mono">
          <span>Acesso Vitalício</span>
          <span>•</span>
          <span>Garantia de 7 Dias</span>
          <span>•</span>
          <span>Mockup PDF Incluso</span>
        </div>
      </div>
    </section>
  );
}
