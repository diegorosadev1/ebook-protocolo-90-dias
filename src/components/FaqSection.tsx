import React, { useState } from "react";
import { ChevronUp, ChevronDown, ShieldCheck, MessageCircle } from "lucide-react";
import { FAQ_DATA } from "../ebookContent";

export default function FaqSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-bold">Dúvidas Comuns</span>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase leading-none">
          Perguntas Frequentes
        </h2>
        <div className="w-16 h-0.5 bg-[#ff0000] mx-auto mt-2 rounded-full" />
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {FAQ_DATA.map((faq, idx) => {
          const isOpen = openFaqIdx === idx;
          return (
            <div
              key={idx}
              className="bg-[#111111] border border-[#ff0000]/15 rounded-lg overflow-hidden transition duration-300 hover:border-[#ff0000]/30"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4.5 text-left flex justify-between items-center gap-4 text-sm font-black text-white font-display uppercase tracking-wider hover:bg-zinc-900/30 transition cursor-pointer"
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-[#ff0000] shrink-0" /> : <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-4.5 pb-4.5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-[#ff0000]/10 bg-[#0c0c0c]">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Trust Banner bottom FAQ */}
      <div className="p-5 bg-[#111111] border border-[#ff0000]/15 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-400 text-xs sm:text-sm font-sans">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
          <span>Ainda com dúvidas? Compre sem risco! Oferecemos garantia incondicional de reembolso total por até 7 dias.</span>
        </div>
        <a 
          href="https://wa.me/5516992372668?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20o%20Protocolo%20Defini%C3%A7%C3%A3o%2090%20Dias" 
          target="_blank" 
          rel="noreferrer" 
          className="w-full md:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_0_15px_rgba(37,211,102,0.35)] hover:shadow-[0_0_25px_rgba(37,211,102,0.55)] shrink-0 font-display hover:scale-[1.02]"
        >
          <MessageCircle className="w-5 h-5 shrink-0 fill-white text-white" />
          Fale Conosco no WhatsApp
        </a>
      </div>
    </section>
  );
}
