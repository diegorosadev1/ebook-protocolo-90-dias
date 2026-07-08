import React from "react";
import { motion } from "motion/react";
import ebookCover from "../assets/images/ebook_cover.jpeg";

interface HeroSectionProps {
  onBuyClick: () => void;
  productPrice: number;
}

export default function HeroSection({
  onBuyClick,
  productPrice,
}: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-hidden">
      {/* Left Side */}
      <motion.div
        className="lg:col-span-6 space-y-6 flex flex-col justify-center"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="text-[#ff0000] font-black text-xs sm:text-sm tracking-[0.25em] uppercase">
          PROTOCOLO DEFINIÇÃO • 90 DIAS
        </div>

        {/* Stacked Brutalist Title */}
        <h1 className="font-display font-black text-[2.2rem] sm:text-[3.2rem] lg:text-[3.4rem] xl:text-[3.8rem] text-white tracking-[-0.05em] leading-[0.88] uppercase">
          <span className="block">
            APRENDA UM MÉTODO SIMPLES <br />E PRÁTICO PARA SEGUIR
          </span>
          <span className="block text-[#ff0000] text-glow-red mt-3 sm:mt-4">
            UMA ALIMENTAÇÃO <br />E UMA ROTINA DE TREINOS
          </span>
          <span className="block mt-3 sm:mt-4">QUE REALMENTE FUNCIONAM.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
          Transforme seu corpo em apenas 90 dias, sem neura e sem restrições
          extremas.
        </p>

        {/* Benefits in 2 columns */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2 max-w-md">
          {[
            "Plano alimentar",
            "Treinos completos",
            "Cardio estratégico",
            "Lista de compras",
            "Suplementação",
            "Tabela de substituições",
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-xs sm:text-sm text-zinc-200 font-extrabold tracking-wide"
            >
              <span className="text-[#ff0000] text-base font-black">✓</span>
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Buy Button & Seal */}
        <div className="pt-4 flex flex-wrap items-center gap-5">
          <motion.button
            onClick={onBuyClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-4 bg-[#ff0000] hover:bg-[#e60000] text-white font-black rounded transition duration-200 shadow-[0_0_25px_rgba(255,0,0,0.35)] hover:shadow-[0_0_35px_rgba(255,0,0,0.55)] cursor-pointer flex flex-col items-center justify-center font-sans tracking-wider"
          >
            <span className="text-base tracking-widest uppercase">
              QUERO O EBOOK
            </span>
            <span className="text-xs text-red-200 font-mono tracking-widest uppercase font-bold mt-0.5">
              Apenas R$ {productPrice.toFixed(2).replace(".", ",")}
            </span>
          </motion.button>

          {/* Side Seal */}
          <div className="flex items-center gap-2 px-3.5 py-2 bg-[#ff0000]/10 border border-[#ff0000]/20 rounded text-[11px] text-[#ff0000] font-black uppercase tracking-widest select-none">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Acesso imediato
          </div>
        </div>
      </motion.div>

      {/* Right Side: Spectacular CSS Virtual 3D Ebook Mockup */}
      <motion.div
        className="lg:col-span-6 relative flex justify-center items-center h-[600px] sm:h-[760px] lg:h-[820px]"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        {/* Pulsing Red Glow */}
        <motion.div
          className="absolute w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] bg-red-600/10 rounded-full filter blur-[90px] pointer-events-none z-0"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />

        {/* Radial Gradient Behind */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.1)_0%,transparent_65%)] pointer-events-none z-0" />

        {/* Subtle floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#ff0000] rounded-full opacity-60 filter blur-[0.5px]"
              style={{
                top: `${20 + i * 12}%`,
                left: `${25 + ((i * 23) % 50)}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, i % 2 === 0 ? 10 : -10, 0],
                opacity: [0.2, 0.7, 0.2],
              }}
              transition={{
                duration: 4.5 + i * 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Giant Floating 3D Book Cover Container */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="relative w-[340px] sm:w-[380px] lg:w-[420px] aspect-[0.66] [perspective:1800px] cursor-pointer z-10"
          onClick={onBuyClick}
        >
          <motion.div
            initial={{ rotateY: -18, rotateX: 4 }}
            whileHover={{
              rotateY: -10,
              rotateX: 6,
              scale: 1.03,
            }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 18,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full h-full shadow-[0_35px_70px_rgba(0,0,0,.75)]"
          >
            {/* Book Spine */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[28px] rounded-l-md bg-gradient-to-r from-zinc-950 via-black to-zinc-800 border-r border-red-900/40 z-30"
              style={{
                right: "100%",
                transformOrigin: "right",
                transform: "rotateY(-90deg)",
              }}
            />

            {/* Cover */}
            <div className="relative w-full h-full overflow-hidden rounded-r-lg border border-red-900/30 bg-black z-20">
              {" "}
              <img
                src={ebookCover}
                alt="Protocolo Definição 90 Dias"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-50 pointer-events-none" />{" "}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
