"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface FloatCard {
  id: number;
  src: string;
  alt: string;
  style: string;
  scatterX: number;
  scatterY: number;
  rotate: number;
  label: string;
  year: string;
}

const HERO_CARDS: FloatCard[] = [
  {
    id: 1,
    src: "/classic_1962.jpg",
    alt: "Amazing Fantasy #15",
    style: "w-full h-full",
    scatterX: -26,
    scatterY: -28,
    rotate: -8,
    label: "Amazing Fantasy #15",
    year: "1962",
  },
  {
    id: 2,
    src: "/tragedy_1973.jpg",
    alt: "The Amazing Spider-Man #121",
    style: "w-full h-full",
    scatterX: 26,
    scatterY: -25,
    rotate: 10,
    label: "Amazing Spider-Man #121",
    year: "1973",
  },
  {
    id: 3,
    src: "/symbiote_1984.jpg",
    alt: "Secret Wars #8",
    style: "w-full h-full",
    scatterX: -28,
    scatterY: -12,
    rotate: 6,
    label: "Secret Wars #8",
    year: "1984",
  },
  {
    id: 4,
    src: "/venom_1988.jpg",
    alt: "The Amazing Spider-Man #300",
    style: "w-full h-full",
    scatterX: 28,
    scatterY: -10,
    rotate: -9,
    label: "Amazing Spider-Man #300",
    year: "1988",
  },
  {
    id: 5,
    src: "/miles_2011.jpg",
    alt: "Ultimate Fallout #4",
    style: "w-full h-full",
    scatterX: -24,
    scatterY: 2,
    rotate: -5,
    label: "Ultimate Fallout #4",
    year: "2011",
  },
  {
    id: 6,
    src: "/future_1992.jpg",
    alt: "Spider-Man 2099 #1",
    style: "w-full h-full",
    scatterX: 24,
    scatterY: 4,
    rotate: 7,
    label: "Spider-Man 2099 #1",
    year: "1992",
  },
];

const getDeckState = (diff: number) => {
  if (diff === 0) {
    return { x: 0, rotate: 0, scale: 1, zIndex: 50, opacity: 1 };
  }
  if (diff === 1) {
    return { x: 20, rotate: 4, scale: 0.94, zIndex: 40, opacity: 0.95 };
  }
  if (diff === 2) {
    return { x: -20, rotate: -4, scale: 0.88, zIndex: 30, opacity: 0.85 };
  }
  return { x: 0, rotate: 0, scale: 0.8, zIndex: 10, opacity: 0 };
};

export function DetailedSpiderWeb() {
  const numRadials = 16;
  const numRings = 9;
  const cx = 50;
  const cy = 50;
  const maxR = 48;

  const radials = [];
  const rings = [];

  for (let i = 0; i < numRadials; i++) {
    const angle = (i * 2 * Math.PI) / numRadials;
    const x2 = (cx + maxR * Math.cos(angle)).toFixed(3);
    const y2 = (cy + maxR * Math.sin(angle)).toFixed(3);
    radials.push(
      <line 
        key={`rad-${i}`} 
        x1={cx} 
        y1={cy} 
        x2={x2} 
        y2={y2} 
        className="stroke-spider-red/25" 
      />
    );
  }

  for (let r = 1; r <= numRings; r++) {
    const radius = (r / numRings) * maxR;
    let pathData = "";
    for (let i = 0; i <= numRadials; i++) {
      const angle1 = (i * 2 * Math.PI) / numRadials;
      const angle2 = (((i + 1) % numRadials) * 2 * Math.PI) / numRadials;
      
      const x1 = (cx + radius * Math.cos(angle1)).toFixed(3);
      const y1 = (cy + radius * Math.sin(angle1)).toFixed(3);
      const x2 = (cx + radius * Math.cos(angle2)).toFixed(3);
      const y2 = (cy + radius * Math.sin(angle2)).toFixed(3);
      
      const midAngle = (angle1 + angle2) / 2;
      const controlR = radius * 0.94;
      const cx_ctrl = (cx + controlR * Math.cos(midAngle)).toFixed(3);
      const cy_ctrl = (cy + controlR * Math.sin(midAngle)).toFixed(3);

      if (i === 0) {
        pathData += `M ${x1} ${y1} Q ${cx_ctrl} ${cy_ctrl} ${x2} ${y2}`;
      } else {
        pathData += ` Q ${cx_ctrl} ${cy_ctrl} ${x2} ${y2}`;
      }
    }
    rings.push(
      <path 
        key={`ring-${r}`} 
        d={pathData} 
        fill="none" 
        className="stroke-spider-red/25" 
      />
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full text-spider-red"
      strokeWidth="0.16"
    >
      {radials}
      {rings}
    </svg>
  );
}

interface HeroCardProps {
  card: FloatCard;
  index: number;
  activeIndex: number;
  totalCards: number;
  converged: boolean;
  scrollYProgress: MotionValue<number>;
  onPrev: () => void;
  onNext: () => void;
  isMobile: boolean;
}

function HeroCard({
  card,
  index,
  activeIndex,
  totalCards,
  converged,
  scrollYProgress,
  onPrev,
  onNext,
  isMobile,
}: HeroCardProps) {
  const scatterMult = isMobile ? 0.45 : 0.85;
  const cardXRaw = useTransform(scrollYProgress, [0, 0.45], [card.scatterX * scatterMult, 0]);
  const cardYRaw = useTransform(scrollYProgress, [0, 0.45], [card.scatterY * scatterMult, 0]);
  const cardX = useTransform(cardXRaw, (v) => `${v}vw`);
  const cardY = useTransform(cardYRaw, (v) => `${v}vh`);
  const cardRotate = useTransform(scrollYProgress, [0, 0.45], [card.rotate, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 0.45], [isMobile ? 0.75 : 0.85, 1]);

  const diff = (index - activeIndex + totalCards) % totalCards;
  const isTop = diff === 0;
  const deck = getDeckState(diff);

  return (
    <motion.div
      style={{
        x: converged ? "0vw" : cardX,
        y: converged ? "0vh" : cardY,
        rotate: converged ? 0 : cardRotate,
        scale: converged ? 1 : cardScale,
      }}
      className={`absolute top-0 left-0 ${card.style} origin-center select-none`}
    >
      <motion.div
        animate={
          converged
            ? {
                x: deck.x,
                rotate: deck.rotate,
                scale: deck.scale,
                zIndex: deck.zIndex,
                opacity: deck.opacity,
              }
            : {
                x: 0,
                rotate: 0,
                scale: 1,
                zIndex: 10,
                opacity: 1,
              }
        }
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        drag={converged && isTop ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={(e, info) => {
          if (info.offset.x > 80) {
            onPrev();
          } else if (info.offset.x < -80) {
            onNext();
          }
        }}
        className="w-full h-full border-4 border-black bg-white p-1 md:p-1.5 rounded shadow-2xl relative cursor-grab active:cursor-grabbing group overflow-hidden"
      >
        <div className="relative w-full h-full overflow-hidden rounded-sm">
          <img
            src={card.src}
            alt={card.alt}
            className="w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-black/[0.04] pointer-events-none" />
        </div>

        <div className="absolute bottom-2 left-2 bg-black text-white px-2 py-0.5 rounded-sm font-mono text-[8px] tracking-widest font-bold">
          {card.year}
        </div>

        {converged && isTop && (
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none mix-blend-overlay" />
        )}
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [converged, setConverged] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Fade out hero text as we scroll
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  // Fade in carousel text once cards converge
  const carouselTextOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);
  const carouselTextY = useTransform(scrollYProgress, [0.4, 0.65], [50, 0]);
  const webOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setConverged(latest >= 0.45);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const totalCards = HERO_CARDS.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalCards);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
  };

  return (
    <div ref={sectionRef} className="relative h-[250vh] bg-[#ebdcc8]">
      {/* Sticky Area */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* Subtle radial paper overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#ebdcc8_85%)] pointer-events-none z-0" />

        {/* 1. INITIAL HERO TYPOGRAPHY */}
        <motion.div
          style={{ 
            opacity: converged ? 0 : heroTextOpacity, 
            y: heroTextY,
            visibility: converged ? "hidden" : "visible"
          }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
        >
          <div className="max-w-4xl flex flex-col items-center">
            <span className="font-mono text-xs md:text-sm tracking-[0.4em] text-spider-red uppercase font-black mb-6">
              The Amazing Collection
            </span>
            <h1 className="font-montserrat font-black text-4xl sm:text-6xl md:text-8xl tracking-tighter text-black uppercase leading-[1.02] mb-6">
              VOCÊ NUNCA <br /> ESTEVE TÃO PERTO <br /> DA TEIA DOS <br />
              <span className="text-spider-red block sm:inline drop-shadow-[0_0_20px_rgba(217,37,39,0.25)]">
                QUADRINHOS CLÁSSICOS.
              </span>
            </h1>
            <p className="font-inter font-light text-black/70 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl">
              Role para baixo para ver os capítulos dispersos convergirem no arquivo definitivo de colecionador.
            </p>
          </div>
        </motion.div>

        {/* 2. CAROUSEL TITLE (Fades in post-convergence) */}
        <motion.div
          style={{ opacity: carouselTextOpacity, y: carouselTextY }}
          className="absolute top-16 left-1/2 -translate-x-1/2 z-20 w-full max-w-xl text-center pointer-events-none flex flex-col items-center"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-spider-red uppercase font-bold mb-2">
            CONVERGÊNCIA COMPLETA
          </span>
          <h2 className="font-montserrat font-black text-2xl md:text-4xl text-black uppercase tracking-tight">
            O ARQUIVO HISTÓRICO
          </h2>
          <p className="text-black/60 text-xs md:text-sm font-light mt-2 px-6">
            Arraste ou deslize o quadrinho do topo para navegar, ou use as setas de navegação abaixo.
          </p>
        </motion.div>

        {/* 3. GLOWING SPIDERWEB (Fades in post-convergence) */}
        <motion.div
          style={{ opacity: webOpacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] md:w-[600px] md:h-[600px] flex items-center justify-center pointer-events-none select-none z-0"
        >
          <div className="w-full h-full animate-spin" style={{ animationDuration: "120s" }}>
            <DetailedSpiderWeb />
          </div>
        </motion.div>

        {/* 4. CONVERGING & SWIPING CARDS AREA (Aligned to Bottom) */}
        <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 w-48 h-72 md:w-56 md:h-84 z-10">
          {HERO_CARDS.map((card, idx) => (
            <HeroCard
              key={card.id}
              card={card}
              index={idx}
              activeIndex={activeIndex}
              totalCards={totalCards}
              converged={converged}
              scrollYProgress={scrollYProgress}
              onPrev={handlePrev}
              onNext={handleNext}
              isMobile={isMobile}
            />
          ))}
        </div>

        {/* 5. CAROUSEL CONTROLS (Fade in post-convergence) */}
        <motion.div
          style={{ opacity: carouselTextOpacity }}
          className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
        >
          {/* Active Card Label */}
          <div className="bg-black/90 backdrop-blur-sm border border-white/15 px-4 py-2 rounded-full flex items-center gap-2">
            <Sparkles size={12} className="text-[#ccff00]" />
            <span className="font-montserrat font-bold text-[10px] tracking-widest text-white uppercase">
              {HERO_CARDS[activeIndex].label}
            </span>
          </div>

          {/* Nav buttons */}
          <div className="flex gap-4">
            <button
              onClick={handlePrev}
              disabled={!converged}
              className="p-3 bg-black hover:bg-black/80 text-white rounded-full border-2 border-black/10 transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
              aria-label="Quadrinho anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              disabled={!converged}
              className="p-3 bg-black hover:bg-black/80 text-white rounded-full border-2 border-black/10 transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
              aria-label="Próximo quadrinho"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Scroll down indicator */}
        {!converged && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-45 animate-bounce-slow">
            <span className="font-mono text-[7px] md:text-[8px] tracking-[0.3em] text-black uppercase font-bold">
              Role para empilhar os quadrinhos
            </span>
            <svg className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
