import React from "react";
import { motion } from "motion/react";
import brunoImage from "../assets/images/bruno.jpeg";

interface AboutBrunoProps {
  onBuyClick: () => void;
  productPrice: number;
}

export default function AboutBruno({
  onBuyClick,
  productPrice,
}: AboutBrunoProps) {
  return (
    <section
      id="sobre"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
    >
      {/* Athlete Graphics mock illustration */}
      {/* Bruno Photo Card */}
      <div className="lg:col-span-5 flex justify-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-[360px] h-[520px] rounded-2xl overflow-hidden border border-red-500/20 bg-zinc-950 shadow-[0_25px_70px_rgba(0,0,0,.65)]"
        >
          {/* Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20" />

          {/* Bruno */}
          <img
            src={brunoImage}
            alt="Bruno Gagliardi"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          {/* Red Glow */}
          <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-red-600/25 to-transparent" />

          {/* Badge */}
          <div className="absolute top-6 left-6">
            <span className="px-4 py-2 rounded-full bg-red-600 text-white text-[11px] font-black uppercase tracking-widest">
              ISSCA CERTIFIED
            </span>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-8 left-8 right-8">
            <h3 className="text-3xl font-black uppercase text-white leading-none">
              BRUNO
              <br />
              <span className="text-red-500">GAGLIARDI</span>
            </h3>

            <div className="w-16 h-1 bg-red-600 rounded-full my-4" />

            <p className="text-zinc-300 text-sm uppercase tracking-[0.2em]">
              Coach • Atleta • Especialista em Peptídeos
            </p>
          </div>
        </motion.div>
      </div>
      {/* Bio text */}
      <div className="lg:col-span-7 space-y-6">
        <span className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-bold">
          O Criador do Método
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase leading-none">
          Quem é o{" "}
          <span className="text-[#ff0000] text-glow-red">Bruno Gagliardi?</span>
        </h2>
        <div className="w-12 h-0.5 bg-[#ff0000] rounded-full" />

        <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
          <p>
            Profissional de Peptídeos certificado pela ISSCA, estudante de
            Nutrição, atleta amador de fisiculturismo e praticante de musculação
            há mais de 20 anos. Mas a minha história nem sempre foi assim.
          </p>
          <p>
            Na infância, enfrentei a obesidade e o bullying, e foi justamente
            essa dor que me impulsionou a transformar minha vida. Ao longo dos
            anos, testei dietas, suplementos e diversas estratégias em busca de
            performance e estética. Em 2022, conheci o universo dos peptídeos e
            recomposição celular profunda.
          </p>
          <p>
            Hoje, compartilho conhecimento prático e baseado em experiência real
            para ajudar outras pessoas a alcançarem sua melhor versão física da
            forma certa, sem neuras, com resultados estéticos de elite.
          </p>
        </div>

        {/* Bullets bio positioning */}
        <div className="grid grid-cols-2 gap-3.5 pt-2">
          {[
            "Atleta há mais de 20 anos",
            "Estudante de Nutrição",
            "Especialista em Peptídeos",
            "Consultor esportivo de elite",
          ].map((bullet, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-xs text-zinc-300 font-semibold font-display"
            >
              <span className="text-red-500">✔</span>
              <span>{bullet.toUpperCase()}</span>
            </div>
          ))}
        </div>

        {/* Red buy button */}
        <div className="pt-6">
          <motion.button
            onClick={onBuyClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-4 bg-[#ff0000] hover:bg-[#e60000] text-white font-black rounded transition duration-200 shadow-[0_0_25px_rgba(255,0,0,0.35)] hover:shadow-[0_0_35px_rgba(255,0,0,0.55)] cursor-pointer flex flex-col items-center justify-center font-sans tracking-wider"
          >
            <span className="text-sm tracking-widest uppercase">
              QUERO EMAGRECER E DEFINIR
            </span>
            <span className="text-[10px] text-red-200 font-mono tracking-widest uppercase font-bold mt-0.5">
              Apenas R$ {productPrice.toFixed(2).replace(".", ",")}
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}

function DumbbellIllustration() {
  return (
    <svg
      className="w-48 h-48 text-zinc-800"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 10.5h18M3 13.5h18M2 9v6M22 9v6M5 7v10M19 7v10"
      />
      <rect
        x="8"
        y="9"
        width="8"
        height="6"
        rx="1"
        fill="currentColor"
        opacity="0.05"
      />
    </svg>
  );
}
