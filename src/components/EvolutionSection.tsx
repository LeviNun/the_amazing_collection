"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";

interface Era {
  id: number;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  colorClass: string;
  bgHex: string;
  badgeBg: string;
  textColor: string;
  badgeText: string;
  timelineLabel: string;
  element: React.ReactNode;
}

const ERAS: Era[] = [
  {
    id: 0,
    year: "1962",
    title: "Herói Clássico",
    subtitle: "Amazing Fantasy #15",
    description:
      "A estreia lendária de Peter Parker. Uma história sobre responsabilidade, juventude e ação retrô que consagrou o Homem-Aranha como um ícone mundial da cultura pop. Capturado em texturas halftone ricas e cores vermelhas vintage quentes.",
    colorClass: "text-spider-red",
    bgHex: "#ebdcc8", // Warm sand
    badgeBg: "bg-spider-red",
    textColor: "text-black",
    badgeText: "text-white",
    timelineLabel: "Clássico",
    element: (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000] bg-white group">
        <img 
          src="/classic_1962.jpg" 
          alt="Amazing Fantasy #15" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute bottom-6 left-6 right-6 font-montserrat text-white z-10">
          <span className="text-[10px] font-mono tracking-widest text-[#ccff00] block font-bold mb-1">ARTE DA CAPA ORIGINAL</span>
          <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Amazing Fantasy #15</h4>
        </div>
      </div>
    ),
  },
  {
    id: 1,
    year: "1973",
    title: "A Tragédia",
    subtitle: "The Amazing Spider-Man #121",
    description:
      "O divisor de águas na história dos quadrinhos. A trágica morte de Gwen Stacy encerrou a inocência da era de prata das HQs, provando que até mesmo os heróis enfrentam desilusões devastadoras e consequências permanentes.",
    colorClass: "text-emerald-800",
    bgHex: "#d4ebd5", // Soft sage green
    badgeBg: "bg-emerald-800",
    textColor: "text-emerald-950",
    badgeText: "text-white",
    timelineLabel: "Tragédia",
    element: (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000] bg-white group">
        <img 
          src="/tragedy_1973.jpg" 
          alt="The Amazing Spider-Man #121" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute bottom-6 left-6 right-6 font-montserrat text-white z-10">
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 block font-bold mb-1">TRAGÉDIA DA ERA DE BRONZE</span>
          <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Amazing Spider-Man #121</h4>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    year: "1984",
    title: "O Simbionte",
    subtitle: "Secret Wars #8",
    description:
      "A escuridão ganha forma. Um traje alienígena elegante e poderoso se funde a Peter Parker, aumentando sua força, mas testando sua moralidade. Estética preta minimalista, contornos brancos brilhantes e puro poder.",
    colorClass: "text-black",
    bgHex: "#e1e5eb", // Light slate gray
    badgeBg: "bg-black",
    textColor: "text-black",
    badgeText: "text-white",
    timelineLabel: "Simbionte",
    element: (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000] bg-white group">
        <img 
          src="/symbiote_1984.jpg" 
          alt="Secret Wars #8" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute bottom-6 left-6 right-6 font-montserrat text-white z-10">
          <span className="text-[10px] font-mono tracking-widest text-[#ccff00] block font-bold mb-1">ESTREIA DO TRAJE PRETO</span>
          <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Secret Wars #8</h4>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    year: "1988",
    title: "Venom à Solta",
    subtitle: "The Amazing Spider-Man #300",
    description:
      "A ascensão do maior nêmesis do Homem-Aranha. A lendária edição #300 de Todd McFarlane apresenta o monstro Venom movido pelo simbionte alienígena, trazendo ação intensa e a atitude marcante dos anos 80 para a série.",
    colorClass: "text-red-950",
    bgHex: "#ebd4d5", // Soft red/pink halftone
    badgeBg: "bg-spider-red",
    textColor: "text-red-950",
    badgeText: "text-white",
    timelineLabel: "Venom",
    element: (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000] bg-white group">
        <img 
          src="/venom_1988.jpg" 
          alt="The Amazing Spider-Man #300" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute bottom-6 left-6 right-6 font-montserrat text-white z-10">
          <span className="text-[10px] font-mono tracking-widest text-spider-red block font-bold mb-1">ORIGEM DO VENOM</span>
          <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Amazing Spider-Man #300</h4>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    year: "2011",
    title: "Miles Morales",
    subtitle: "Ultimate Fallout #4",
    description:
      "Redefinindo a máscara. Miles Morales traz o estilo de arte urbana do Brooklyn, vibração juvenil e disparos de veneno elétrico para o legado do herói. Marcado por tons amarelos neon ousados e camadas de grafite em spray.",
    colorClass: "text-amber-800",
    bgHex: "#f8f2cd", // Neon yellow-tan
    badgeBg: "bg-black",
    textColor: "text-black",
    badgeText: "text-[#ccff00]",
    timelineLabel: "Miles",
    element: (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000] bg-white group">
        <img 
          src="/miles_2011.jpg" 
          alt="Ultimate Fallout #4" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute bottom-6 left-6 right-6 font-montserrat text-white z-10">
          <span className="text-[10px] font-mono tracking-widest text-spider-yellow block font-bold mb-1">ESTREIA DE MILES MORALES</span>
          <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Ultimate Fallout #4</h4>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    year: "2099",
    title: "Futuro Cyber",
    subtitle: "Spider-Man 2099 #1",
    description:
      "Onde as lendas transcendem o tempo. Miguel O'Hara combate a corrupção de alta tecnologia entre os imensos arranha-céus de Nueva York. Estética cyber escura, circuitos azuis elétricos, glassmorphism e redes de laser.",
    colorClass: "text-blue-900",
    bgHex: "#dce6f8", // Cyber ice blue
    badgeBg: "bg-blue-950",
    textColor: "text-blue-950",
    badgeText: "text-white",
    timelineLabel: "Cyber",
    element: (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_#000] bg-white group">
        <img 
          src="/future_1992.jpg" 
          alt="Spider-Man 2099 #1" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute bottom-6 left-6 right-6 font-montserrat text-white z-10">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 block font-bold mb-1">LINHA DO TEMPO MIGUEL O'HARA</span>
          <h4 className="text-2xl font-black uppercase tracking-tight leading-none">Spider-Man 2099 #1</h4>
        </div>
      </div>
    ),
  },
];

export default function EvolutionSection() {
  const [activeEra, setActiveEra] = useState(0);

  return (
    <section
      id="evolution"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden transition-colors duration-700 py-20 md:py-24"
      style={{ backgroundColor: ERAS[activeEra].bgHex }}
    >
      {/* Centered Watermark Year Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <span className="font-montserrat font-black text-[16rem] md:text-[24rem] opacity-[0.03] text-black leading-none uppercase tracking-tighter">
          {ERAS[activeEra].year}
        </span>
      </div>

      <div className="max-w-5xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
        {/* LEFT COLUMN: Text Content */}
        <div className="w-full flex flex-col justify-center items-center md:items-end relative z-10">
          <div className="max-w-lg w-full relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className={`font-mono text-xs md:text-sm tracking-[0.3em] font-black uppercase ${ERAS[activeEra].badgeBg} ${ERAS[activeEra].badgeText} px-3 py-1 rounded border-2 border-black`}>
                ERA {activeEra + 1}
              </span>
              <span className={`font-mono text-xs md:text-sm font-black tracking-widest ${ERAS[activeEra].textColor} flex items-center gap-1.5`}>
                <Calendar size={12} /> {ERAS[activeEra].year}
              </span>
            </div>
            
            {/* Title */}
            <div className="overflow-hidden min-h-[56px] md:min-h-[72px] mb-4">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={ERAS[activeEra].title}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-montserrat font-black text-4xl md:text-6xl tracking-tighter text-black uppercase leading-none"
                >
                  {ERAS[activeEra].title}
                </motion.h2>
              </AnimatePresence>
            </div>

            {/* Subtitle */}
            <div className="overflow-hidden min-h-[28px] mb-6">
              <AnimatePresence mode="wait">
                <motion.h3
                  key={ERAS[activeEra].subtitle}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-montserrat font-bold text-sm md:text-base uppercase tracking-widest text-black/60"
                >
                  {ERAS[activeEra].subtitle}
                </motion.h3>
              </AnimatePresence>
            </div>

            {/* Description */}
            <div className="min-h-[100px] text-sm md:text-base text-black/70 leading-relaxed font-light mb-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={ERAS[activeEra].description}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  {ERAS[activeEra].description}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Redesigned Premium Timeline Navigator */}
            <div className="relative w-full pt-8 mt-10 border-t border-black/15 z-10">
              {/* Connector Line */}
              <div className="absolute top-[48px] left-3 right-3 h-[2px] bg-black/10 z-0" />
              
              <div className="flex justify-between items-center relative z-10">
                {ERAS.map((era) => {
                  const isActive = activeEra === era.id;
                  return (
                    <button
                      key={era.id}
                      onClick={() => {
                        setActiveEra(era.id);
                      }}
                      className="flex flex-col items-center gap-2 group cursor-pointer"
                      aria-label={`Ir para era ${era.timelineLabel}`}
                    >
                      {/* Node Circle */}
                      <div className={`px-2.5 h-9 rounded-full border-2 border-black flex items-center justify-center font-montserrat font-black text-[10px] md:text-[11px] transition-all duration-300 ${
                        isActive
                          ? "bg-black text-[#ccff00] scale-110 shadow-[3px_3px_0px_#000]"
                          : "bg-white text-black hover:bg-black/5"
                      }`}>
                        {era.year}
                      </div>
                      
                      {/* Short Label Info */}
                      <span className={`font-montserrat font-bold text-[8px] tracking-wider uppercase transition-all duration-300 ${
                        isActive ? "text-black scale-105" : "text-black/40 group-hover:text-black"
                      }`}>
                        {era.timelineLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Visual card display */}
        <div className="w-full flex items-center justify-center md:justify-start relative z-10">
          <div className="w-full max-w-[380px] md:max-w-[400px] aspect-[3/4] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEra}
                initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.95, rotateY: -15 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full"
              >
                {ERAS[activeEra].element}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
