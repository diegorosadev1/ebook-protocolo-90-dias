import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";

import HeroSection from "./HeroSection";
import ProblemSection from "./ProblemSection";
import ForWhomSection from "./ForWhomSection";
import AboutBruno from "./AboutBruno";
import TestimonialsSection from "./TestimonialsSection";
import WhatYouGetSection from "./WhatYouGetSection";
import OfferSection from "./OfferSection";
import FaqSection from "./FaqSection";
import FinalCtaSection from "./FinalCtaSection";
import Footer from "./Footer";

interface SalesPageProps {
  onBuyClick: () => void;
  productPrice: number;
}

export default function SalesPage({ onBuyClick, productPrice }: SalesPageProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-[#ff0000] selection:text-white pt-[42px]">
      {/* Fixed Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-[42px] bg-[#FF1A1A] z-[100] flex items-center justify-center select-none overflow-hidden px-4 shadow-[0_2px_15px_rgba(255,26,26,0.35)]">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        />
        <span className="relative z-10 text-white font-sans text-xs sm:text-sm font-black uppercase tracking-wider text-center">
          Você está pronto para transformar seu corpo nos próximos 90 dias?
        </span>
      </div>

      {/* Visual background lines & glow simulation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-30">
        {/* Glowing red orbs */}
        <div className="absolute top-[5%] right-[5%] w-[600px] h-[600px] bg-gradient-to-br from-[#ff0000]/15 to-transparent rounded-full filter blur-[140px]" />
        <div className="absolute top-[50%] left-[-10%] w-[500px] h-[500px] bg-[#ff0000]/10 rounded-full filter blur-[150px]" />
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10">
        {/* 1. HERO SECTION */}
        <HeroSection onBuyClick={onBuyClick} productPrice={productPrice} />

        {/* BELOW HERO QUICK STRIP */}
        <div className="bg-[#ff0000] py-6 shadow-[0_0_20px_rgba(255,0,0,0.25)] border-y border-red-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-lg sm:text-xl font-black text-white font-display tracking-tight">+15 CAPÍTULOS</p>
              <p className="text-[10px] text-red-100 font-mono uppercase tracking-wider font-semibold">Guia Teórico e Prático</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-black text-white font-display tracking-tight">PLANO ALIMENTAR</p>
              <p className="text-[10px] text-red-100 font-mono uppercase tracking-wider font-semibold">Bloco de Dietas Prontos</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-black text-white font-display tracking-tight">TREINOS COMPLETOS</p>
              <p className="text-[10px] text-red-100 font-mono uppercase tracking-wider font-semibold">Séries e Repetições</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-black text-white font-display tracking-tight">ACESSO IMEDIATO</p>
              <p className="text-[10px] text-red-100 font-mono uppercase tracking-wider font-semibold">No seu celular agora</p>
            </div>
          </div>
        </div>

        {/* 2. O PROBLEMA SECTION */}
        <ProblemSection />

        {/* 3. PARA QUEM É SECTION */}
        <ForWhomSection />

        {/* 4. SOBRE O BRUNO */}
        <AboutBruno onBuyClick={onBuyClick} productPrice={productPrice} />

        {/* 5. DEPOIMENTOS (BEFORE/AFTER DYNAMIC CAROUSEL) */}
        <TestimonialsSection />

        {/* 6. O QUE VOCÊ RECEBE */}
        <WhatYouGetSection onBuyClick={onBuyClick} />

        {/* 7. OFERTA (FUNDO VERMELHO) */}
        <OfferSection onBuyClick={onBuyClick} productPrice={productPrice} />

        {/* 8. FAQ */}
        <FaqSection />

        {/* 9. CTA FINAL */}
        <FinalCtaSection onBuyClick={onBuyClick} productPrice={productPrice} />

        {/* 10. FOOTER */}
        <Footer />

        {/* Floating Back to Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 p-3 bg-[#ff0000] hover:bg-[#e60000] text-white rounded-full shadow-[0_0_15px_rgba(255,0,0,0.4)] hover:shadow-[0_0_25px_rgba(255,0,0,0.7)] hover:scale-110 transition-all duration-200 border border-red-400/20 flex items-center justify-center cursor-pointer"
              title="Voltar ao topo"
              aria-label="Voltar ao topo"
            >
              <ChevronUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
