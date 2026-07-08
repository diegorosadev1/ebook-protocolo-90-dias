import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import transformation1 from "../assets/images/evolucao1.jpg";
import transformation2 from "../assets/images/evolucao2.jpg";
import transformation3 from "../assets/images/evolucao3.jpg";
import transformation4 from "../assets/images/evolucao4.jpg";

export default function TestimonialsSection() {
  const carouselTransformations = [
    { id: 1, img: transformation1, alt: "Evolução Aluno 1" },
    { id: 2, img: transformation2, alt: "Evolução Aluna 2" },
    { id: 3, img: transformation3, alt: "Evolução Aluno 3" },
    { id: 4, img: transformation4, alt: "Evolução Aluno 4" },
  ];

  const [carouselIdx, setCarouselIdx] = useState(0);
  const [carouselHovered, setCarouselHovered] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(1);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (typeof window !== "undefined") {
        if (window.innerWidth >= 1024) {
          setItemsPerView(4);
        } else if (window.innerWidth >= 768) {
          setItemsPerView(3);
        } else if (window.innerWidth >= 640) {
          setItemsPerView(2);
        } else {
          setItemsPerView(1);
        }
      }
    };
    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const maxIdx = Math.max(0, carouselTransformations.length - itemsPerView);

  // Auto scroll effect for carousel
  useEffect(() => {
    if (carouselHovered || maxIdx === 0) return;
    const interval = setInterval(() => {
      setCarouselIdx((prev) => (prev >= maxIdx ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselHovered, maxIdx]);

  return (
    <section id="depoimentos" className="bg-[#0b0b0b] border-y border-[#ff0000]/10 py-28 md:py-36 space-y-16 my-12">
      <div className="text-center max-w-3xl mx-auto space-y-4 px-4">
        <span className="text-xs font-mono text-[#ff0000] uppercase tracking-widest font-bold">Depoimentos reais</span>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase leading-none">
          <span className="text-[#ff0000]">Transformações</span> Reais de Alunos
        </h2>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          Confira algumas das evoluções de alunos da consultoria do Bruno que aplicaram os mesmos princípios ensinados neste eBook. Os resultados apresentados são de pessoas que seguiram o método com consistência e dedicação, demonstrando na prática o potencial da metodologia.
        </p>
        <div className="w-16 h-0.5 bg-[#ff0000] mx-auto mt-2 rounded-full" />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-4 md:px-14">
        <div className="overflow-hidden w-full rounded-2xl">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${(carouselIdx * 100) / itemsPerView}%)` }}
            onMouseEnter={() => setCarouselHovered(true)}
            onMouseLeave={() => setCarouselHovered(false)}
          >
            {carouselTransformations.map((item) => (
              <div 
                key={item.id} 
                className="shrink-0 p-3"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <div className="relative group overflow-hidden rounded-xl border border-zinc-900 bg-[#111111] transition-all duration-300 shadow-xl hover:border-[#ff0000] hover:shadow-[0_0_25px_rgba(255,0,0,0.3)]">
                  <img 
                    src={item.img} 
                    alt={item.alt} 
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Navigation Arrows */}
        {maxIdx > 0 && (
          <>
            <button 
              onClick={() => setCarouselIdx((prev) => (prev === 0 ? maxIdx : prev - 1))}
              className="absolute left-1 md:left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/85 hover:bg-[#ff0000] border border-zinc-800 hover:border-[#ff0000] text-white rounded-full flex items-center justify-center transition-all duration-200 z-10 cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(255,0,0,0.4)]"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCarouselIdx((prev) => (prev >= maxIdx ? 0 : prev + 1))}
              className="absolute right-1 md:right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/85 hover:bg-[#ff0000] border border-zinc-800 hover:border-[#ff0000] text-white rounded-full flex items-center justify-center transition-all duration-200 z-10 cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(255,0,0,0.4)]"
              aria-label="Próximo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom Indicator Dots */}
        {maxIdx > 0 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIdx + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCarouselIdx(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  carouselIdx === idx 
                    ? "bg-[#ff0000] w-6 shadow-[0_0_10px_rgba(255,0,0,0.5)]" 
                    : "bg-zinc-700 hover:bg-zinc-500"
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
