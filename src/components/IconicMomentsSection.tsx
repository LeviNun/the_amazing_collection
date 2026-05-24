"use client";

import { motion } from "framer-motion";
import { Book, Compass, Heart, Award, Layers } from "lucide-react";

interface Moment {
  id: number;
  tag: string;
  headline: string;
  subhead: string;
  description: string;
  icon: React.ReactNode;
  bgHex: string;
  textColor: string;
  badgeBg: string;
  visual: React.ReactNode;
}

const MOMENTS: Moment[] = [
  {
    id: 1,
    tag: "MOMENTO I: O NASCIMENTO (1962)",
    headline: "Com Grandes Poderes",
    subhead: "Amazing Fantasy #15",
    description:
      "O marco definidor da lenda. Uma perda trágica ensina o jovem Peter Parker que dons extraordinários exigem responsabilidade equivalente. Amazing Fantasy #15 marca o nascimento monumental do legado do Homem-Aranha.",
    icon: <Book size={18} className="text-white" />,
    bgHex: "#fcfaf2", // Ivory
    textColor: "text-spider-red",
    badgeBg: "bg-spider-red",
    visual: (
      <div className="relative w-full h-full flex items-center justify-center p-8 bg-black/5 rounded-2xl border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden">
        <div className="absolute inset-0 halftone-red opacity-10" />
        <div className="relative w-48 h-72 transition-transform duration-500 hover:rotate-3 hover:scale-105 select-none rounded border-2 border-black overflow-hidden shadow-xl">
          <img src="/classic_1962.jpg" alt="Amazing Fantasy #15" className="w-full h-full object-cover" />
        </div>
      </div>
    ),
  },
  {
    id: 2,
    tag: "MOMENTO II: A TRAGÉDIA (1973)",
    headline: "A Partida de Gwen Stacy",
    subhead: "The Amazing Spider-Man #121",
    description:
      "O fim da inocência da era de prata. Em uma batalha contra o Duende Verde, Peter Parker enfrenta seu fracasso mais devastador, consolidando a seriedade e o realismo de sua jornada heroica.",
    icon: <Heart size={18} className="text-white" />,
    bgHex: "#f3faf4", // Light mint
    textColor: "text-emerald-800",
    badgeBg: "bg-emerald-800",
    visual: (
      <div className="relative w-full h-full flex items-center justify-center p-8 bg-black/5 rounded-2xl border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden">
        <div className="absolute inset-0 halftone-dark opacity-10" />
        <div className="relative w-48 h-72 transition-transform duration-500 hover:-rotate-3 hover:scale-105 select-none rounded border-2 border-black overflow-hidden shadow-xl">
          <img src="/tragedy_1973.jpg" alt="The Amazing Spider-Man #121" className="w-full h-full object-cover" />
        </div>
      </div>
    ),
  },
  {
    id: 3,
    tag: "MOMENTO III: O SIMBIONTE (1984)",
    headline: "A Escuridão Toma Forma",
    subhead: "Secret Wars #8",
    description:
      "Um renascimento cósmico. O Homem-Aranha se une a um misterioso traje alienígena, dando início a uma era sombria e poderosa de traje preto que mudaria a vida de Peter e criaria o Venom.",
    icon: <Layers size={18} className="text-white" />,
    bgHex: "#fafafc", // Slate white
    textColor: "text-zinc-900",
    badgeBg: "bg-black",
    visual: (
      <div className="relative w-full h-full flex items-center justify-center p-8 bg-black/5 rounded-2xl border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden">
        <div className="absolute inset-0 glow-halo-blue opacity-15" />
        <div className="relative w-48 h-72 transition-transform duration-500 hover:rotate-2 hover:scale-105 select-none rounded border-2 border-black overflow-hidden shadow-xl">
          <img src="/symbiote_1984.jpg" alt="Secret Wars #8" className="w-full h-full object-cover" />
        </div>
      </div>
    ),
  },
  {
    id: 4,
    tag: "MOMENTO IV: O CONFLITO (1988)",
    headline: "A Origem do Venom",
    subhead: "The Amazing Spider-Man #300",
    description:
      "O legado forjado no veneno. A lendária edição 300 de Todd McFarlane liberta Venom no mundo. Um confronto de alto contraste de pura velocidade contra a força brutal do simbionte que redefiniu a arte das HQs.",
    icon: <Award size={18} className="text-white" />,
    bgHex: "#faf3f4", // Light pink
    textColor: "text-spider-red",
    badgeBg: "bg-spider-red",
    visual: (
      <div className="relative w-full h-full flex items-center justify-center p-8 bg-black/5 rounded-2xl border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden">
        <div className="absolute inset-0 halftone-red opacity-15" />
        <div className="relative w-48 h-72 transition-transform duration-500 hover:-rotate-2 hover:scale-105 select-none rounded border-2 border-black overflow-hidden shadow-xl">
          <img src="/venom_1988.jpg" alt="The Amazing Spider-Man #300" className="w-full h-full object-cover" />
        </div>
      </div>
    ),
  },
  {
    id: 5,
    tag: "MOMENTO V: O LEGADO",
    headline: "Teia de Gerações",
    subhead: "Miles Morales & 2099",
    description:
      "O contínuo da coragem. O Homem-Aranha não é mais apenas uma pessoa; é um ideal. De Miles Morales no Brooklyn a Miguel O'Hara nas torres neon de 2099, o legado atravessa dimensões.",
    icon: <Compass size={18} className="text-white" />,
    bgHex: "#f0f4fc", // Light blue
    textColor: "text-blue-900",
    badgeBg: "bg-blue-900",
    visual: (
      <div className="relative w-full h-full flex items-center justify-center p-8 bg-black/5 rounded-2xl border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden">
        <div className="absolute inset-0 scanlines opacity-5" />
        <div className="relative w-64 h-72 flex items-center justify-center select-none">
          <div className="absolute left-2 w-32 h-48 bg-white border-2 border-black rounded shadow-lg -rotate-12 transition-transform duration-500 hover:scale-105 hover:z-20 hover:-rotate-6 overflow-hidden">
            <img src="/miles_2011.jpg" alt="Miles Morales" className="w-full h-full object-cover" />
          </div>
          <div className="absolute right-2 w-32 h-48 bg-white border-2 border-black rounded shadow-xl rotate-12 transition-transform duration-500 hover:scale-105 hover:z-20 hover:rotate-6 overflow-hidden">
            <img src="/future_1992.jpg" alt="Spider-Man 2099" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    ),
  },
];

export default function IconicMomentsSection() {
  return (
    <section id="moments" className="relative w-full overflow-hidden">
      {MOMENTS.map((moment) => (
        <div
          key={moment.id}
          className="w-full min-h-screen flex items-center py-24 px-6 md:px-12 relative overflow-hidden border-b-4 border-black"
          style={{ backgroundColor: moment.bgHex }}
        >
          {/* Subtle grid line decoration */}
          <div className="absolute top-0 right-1/2 w-[1px] h-full bg-black/[0.04] pointer-events-none hidden md:block" />

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            {/* Editorial Content */}
            <motion.div
              initial={{ 
                opacity: 0, 
                x: moment.id % 2 === 0 ? 80 : -80 
              }}
              whileInView={{ 
                opacity: 1, 
                x: 0 
              }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col justify-center order-2 ${moment.id % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`p-2 rounded border-2 border-black ${moment.badgeBg}`}>
                  {moment.icon}
                </span>
                <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-black font-black uppercase">
                  {moment.tag}
                </span>
              </div>
              
              <h2 className="font-montserrat font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-black mb-4 leading-none">
                {moment.headline.split(" ").slice(0, -1).join(" ")}{" "}
                <span className={moment.textColor}>
                  {moment.headline.split(" ").slice(-1)}
                </span>
              </h2>

              <h3 className="font-montserrat font-bold text-sm md:text-base uppercase tracking-widest text-black/60 mb-6">
                {moment.subhead}
              </h3>

              <div className="w-20 h-[3px] bg-black/85 mb-8" />

              <p className="text-black/80 text-base md:text-lg leading-relaxed font-light max-w-xl">
                {moment.description}
              </p>
            </motion.div>

            {/* Visual Panel */}
            <motion.div
              initial={{ 
                opacity: 0, 
                scale: 0.9,
                x: moment.id % 2 === 0 ? -80 : 80,
                rotate: moment.id % 2 === 0 ? -6 : 6
              }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
                x: 0,
                rotate: 0
              }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className={`w-full aspect-square flex items-center justify-center order-1 ${moment.id % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}
            >
              {moment.visual}
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
}
