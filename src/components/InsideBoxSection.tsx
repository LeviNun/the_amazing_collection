"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Shield, Package } from "lucide-react";

interface BoxItem {
  id: number;
  category: string;
  title: string;
  badge?: string;
  shortDesc: string;
  longDesc: string;
  visual: React.ReactNode;
  specs: string[];
}

export default function InsideBoxSection() {
  const [selectedItem, setSelectedItem] = useState<BoxItem | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const [holoStyle, setHoloStyle] = useState({ x: "50%", y: "50%", rotateX: 0, rotateY: 0 });

  const handleMouseMoveHolo = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
    const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 8;

    setHoloStyle({
      x: `${px}%`,
      y: `${py}%`,
      rotateX: rotX,
      rotateY: rotY,
    });
  };

  const handleMouseLeaveHolo = () => {
    setHoloStyle({ x: "50%", y: "50%", rotateX: 0, rotateY: 0 });
  };

  const items: BoxItem[] = [
    {
      id: 1,
      category: "HQs Raras",
      title: "A Trilogia do Legado",
      badge: "PILHA DE 3 HQS",
      shortDesc: "Reproduções dos quadrinhos vintage originais com momentos históricos do Homem-Aranha.",
      longDesc: "Este conjunto inclui reproduções físicas de alta fidelidade e qualidade de arquivo de Amazing Fantasy #15, The Amazing Spider-Man #121 (A Morte de Gwen Stacy) e Secret Wars #8. Impresso em papel estilo polpa vintage de alta gramatura com tintas fiéis das décadas de 1960/80.",
      specs: ["3x Volumes Históricos", "Papel de Alta Gramatura 70lb", "Anúncios Retrô Originais Inclusos", "Envelopes Protetores Livres de Ácido"],
      visual: (
        <div className="relative w-full h-full flex items-center justify-center p-6 bg-spider-blue/10 rounded-xl overflow-hidden">
          <div className="absolute inset-0 halftone-dark opacity-5" />
          {/* Stack of HQs */}
          <div className="relative w-36 h-52 select-none">
            {/* Comic 3 (Back) */}
            <div 
              className={`absolute top-3 left-6 w-full h-full border border-black rounded overflow-hidden shadow-md transition-transform duration-500 ${
                hoveredIndex === 0 ? "translate-x-10 -translate-y-6 rotate-6" : ""
              }`}
            >
              <img src="/venom_1988.jpg" alt="Amazing Spider-Man #300" className="w-full h-full object-cover" />
            </div>
            {/* Comic 2 (Middle) */}
            <div 
              className={`absolute top-1.5 left-3 w-full h-full border border-black rounded overflow-hidden shadow-lg transition-transform duration-500 ${
                hoveredIndex === 0 ? "translate-x-5 -translate-y-3 rotate-3" : ""
              }`}
            >
              <img src="/tragedy_1973.jpg" alt="The Amazing Spider-Man #121" className="w-full h-full object-cover" />
            </div>
            {/* Comic 1 (Front) */}
            <div 
              className={`absolute -top-3 left-0 w-full h-full border-2 border-black rounded overflow-hidden shadow-xl transition-transform duration-500 ${
                hoveredIndex === 0 ? "-translate-x-3 -translate-y-2 -rotate-3" : ""
              }`}
            >
              <img src="/classic_1962.jpg" alt="Amazing Fantasy #15" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      category: "Pôsteres Exclusivos",
      title: "Pôsteres de Galeria Editorial",
      badge: "PÔSTERES FINE-ART",
      shortDesc: "Serigrafias minimalistas gigantes representando a dupla existência de Peter Parker.",
      longDesc: "Desenvolvidos por renomados artistas gráficos de quadrinhos, estes pôsteres de serigrafia de 18x24 polegadas retratam a dualidade de alto contraste do Homem-Aranha. Uma impressão captura as teias de Nova York, enquanto a outra retrata as sombras marcantes do fardo civil de Peter.",
      specs: ["2x Pôsteres Temáticos de 18\"x24\"", "Papel de Museu Livre de Ácido 100lb", "Acabamento em Verniz Localizado UV", "Carimbo Oficial de Colecionador"],
      visual: (
        <div className="relative w-full h-full flex items-center justify-center p-6 bg-spider-blue/10 rounded-xl overflow-hidden group">
          <div className="absolute inset-0 halftone-dark opacity-5" />
          {/* Framed Posters */}
          <div className="relative w-40 h-56 flex items-center justify-center">
            {/* Poster 2 */}
            <div 
              className={`absolute w-28 h-40 bg-black border border-zinc-700 overflow-hidden shadow-lg origin-bottom-right transition-transform duration-500 ${
                hoveredIndex === 1 ? "rotate-[15deg] translate-x-6 -translate-y-4" : "rotate-[5deg]"
              }`}
            >
              <img src="/symbiote_1984.jpg" alt="Poster Symbiote" className="w-full h-full object-cover" />
            </div>
            {/* Poster 1 */}
            <div 
              className={`absolute w-28 h-40 bg-spider-black border border-spider-red/40 overflow-hidden shadow-xl origin-bottom-left transition-transform duration-500 ${
                hoveredIndex === 1 ? "-rotate-[10deg] -translate-x-6 -translate-y-4" : "-rotate-[5deg]"
              }`}
            >
              <img src="/miles_2011.jpg" alt="Poster Miles" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      category: "Cards Colecionáveis",
      title: "Grid Holográfico de Personagens",
      badge: "CARDS HOLOGRÁFICOS",
      shortDesc: "Cards de liga metálica premium revestidos com acabamento cromático prismático.",
      longDesc: "Estes cards metálicos pesados representam os principais aliados e inimigos da história do Homem-Aranha. Finalizados em folha holográfica de difração real que captura a luz ambiente em cores cromáticas.",
      specs: ["5x Cards de Liga Metálica Holográfica", "Acabamento Holográfico Premium", "Verso Metálico Vermelho Polido", "Envelopes Protetores de Acrílico"],
      visual: (
        <div 
          className="relative w-full h-full flex items-center justify-center p-6 bg-spider-blue/10 rounded-xl overflow-hidden"
          onMouseMove={handleMouseMoveHolo}
          onMouseLeave={handleMouseLeaveHolo}
          style={{ perspective: 1000 }}
        >
          {/* Holographic metallic card with tilt */}
          <div 
            className="w-32 h-48 bg-zinc-900 border border-black rounded-lg shadow-xl relative overflow-hidden flex flex-col justify-between p-4"
            style={{
              transform: hoveredIndex === 2 
                ? `rotateX(${holoStyle.rotateX}deg) rotateY(${holoStyle.rotateY}deg)` 
                : `rotateX(0deg) rotateY(0deg)`,
              transition: hoveredIndex === 2 ? "none" : "transform 0.5s ease"
            }}
          >
            {/* Holographic character background image */}
            <div className="absolute inset-0 z-0">
              <img src="/future_1992.jpg" alt="Card Character" className="w-full h-full object-cover filter contrast-125 saturate-50 opacity-60 mix-blend-lighten" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            </div>

            {/* Holographic glare sheet */}
            {hoveredIndex === 2 && (
              <div 
                className="absolute inset-0 pointer-events-none mix-blend-color-dodge opacity-80 z-10"
                style={{
                  background: `radial-gradient(circle at ${holoStyle.x} ${holoStyle.y}, rgba(255, 0, 128, 0.4) 0%, rgba(0, 255, 255, 0.4) 50%, transparent 100%)`
                }}
              />
            )}
            
            <div className="relative z-10 flex justify-between items-center">
              <span className="font-mono text-[8px] text-white/50">SÉRIE A</span>
              <Sparkles size={12} className="text-spider-yellow" />
            </div>
            
            <div className="relative z-10 text-center mt-auto">
              <h4 className="font-montserrat font-extrabold text-[10px] tracking-wider text-white leading-none">PROTOCOLO 2099</h4>
              <p className="text-[8px] text-spider-yellow/80 mt-1">GRID GENESIS_01</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      category: "Arte de Edição Limitada",
      title: "Arte Original Emoldurada",
      badge: "MOLDURA FINE-ART",
      shortDesc: "Um quadro de qualidade de museu contendo esboços a lápis originais de lendas das HQs.",
      longDesc: "Uma requintada apresentação emoldurada contendo impressões dos esboços conceituais originais do lendário Steve Ditko. Protegido por uma moldura de metal escovado preto com vidro antirreflexo.",
      specs: ["1x Impressão de Arte Emoldurada com Vidro", "Vidro Antirreflexo de Qualidade de Museu", "Moldura de Alumínio Preto Escovado", "Réplica Autografada com Número de Série"],
      visual: (
        <div className="relative w-full h-full flex items-center justify-center p-6 bg-spider-blue/10 rounded-xl overflow-hidden">
          <div className="absolute inset-0 halftone-dark opacity-5" />
          {/* Framed Canvas with glare overlay */}
          <div 
            className={`w-40 h-44 bg-zinc-950 border-4 border-zinc-800 rounded shadow-xl relative flex items-center justify-center p-3 transition-transform duration-500 ${
              hoveredIndex === 3 ? "scale-105 rotate-2" : ""
            }`}
          >
            {/* Matte white inner border */}
            <div className="w-full h-full bg-[#f5f3f0] border border-black flex flex-col justify-between p-2 text-black">
              <div className="w-full h-full overflow-hidden border border-black/10 relative">
                <img src="/classic_1962.jpg" alt="Steve Ditko Sketch" className="w-full h-full object-cover filter sepia contrast-125 saturate-50" />
                <div className="absolute inset-0 bg-white/10 mix-blend-color" />
              </div>
              <div className="text-[8px] text-center font-bold tracking-widest mt-1.5">DITKO_CONCEITO_1962</div>
            </div>
            {/* Reflection flare overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
          </div>
        </div>
      ),
    },
    {
      id: 5,
      category: "Edições Especiais",
      title: "Edição de Colecionador Numerada",
      badge: "CÓPIA LIMITADA #001/500",
      shortDesc: "Edição em capa dura estampada individualmente com detalhes em folha de prata.",
      longDesc: "A peça central definitiva do colecionador. Um livro compilação em capa dura oversized personalizado, estampado com número de série individual de 001 a 500, revestido com folha de prata metálica.",
      specs: ["Limitado a 500 Cópias no Mundo", "Formato Oversized com Capa Dura Pesada", "Acabamento Genuíno em Folha de Prata", "Certificado com Número de Série Carimbado à Mão"],
      visual: (
        <div className="relative w-full h-full flex items-center justify-center p-6 bg-spider-blue/10 rounded-xl overflow-hidden">
          <div className="absolute inset-0 glow-halo-red opacity-15" />
          {/* Silver hardback book */}
          <div 
            className={`w-32 h-48 bg-zinc-950 border-y border-r border-zinc-700 rounded-r shadow-xl relative flex flex-col justify-between p-1.5 transition-all duration-500 overflow-hidden ${
              hoveredIndex === 4 ? "translate-x-2 -rotate-6 shadow-lg" : ""
            }`}
          >
            {/* Spine Highlight */}
            <div className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black via-zinc-900 to-black border-r border-zinc-800" />
            
            {/* Cover art image */}
            <div className="w-full h-full ml-2 overflow-hidden relative flex flex-col justify-between p-2.5 z-10">
              <img src="/venom_1988.jpg" alt="ASM 300 Collector Cover" className="absolute inset-0 w-full h-full object-cover filter contrast-125 opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
              
              <div className="relative z-10 flex justify-between items-center">
                <span className="font-mono text-[8px] text-white/90 bg-spider-red/80 px-1 rounded-sm">LIMITADA</span>
                <Shield size={14} className="text-spider-yellow fill-spider-yellow" />
              </div>
              
              <div className="relative z-10 bg-black/80 backdrop-blur-sm p-1 rounded border border-white/10 text-center">
                <span className="font-montserrat font-black text-[9px] text-white block leading-none">THE AMAZING</span>
                <span className="font-mono text-[8px] text-spider-yellow">Nº 001 / 500</span>
              </div>
            </div>
            
            {/* Metallic shine reflection overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none z-20" />
          </div>
        </div>
      ),
    },
    {
      id: 6,
      category: "Itens Limitados",
      title: "Pin de Teia Escarlate",
      badge: "PIN DE COLECIONADOR",
      shortDesc: "Pin de liga metálica pesada com detalhes em esmalte vermelho escovado.",
      longDesc: "Um pin de lapela exclusivo de liga de latão pesado com esmalte de resina vermelho aranha aplicado à mão. Acondicionado em uma caixa de veludo preto com etiquetas vintage personalizadas da Marvel.",
      specs: ["Liga de Latão Sólido de Alta Densidade", "Preenchimento de Esmalte Vermelho Feito à Mão", "Estojo Premium de Veludo", "Cartão de Autenticidade Incluso"],
      visual: (
        <div className="relative w-full h-full flex items-center justify-center p-6 bg-spider-blue/10 rounded-xl overflow-hidden">
          <div className="absolute inset-0 halftone-dark opacity-5" />
          {/* Circular Pin Box */}
          <div 
            className={`w-32 h-32 bg-[#1a1215] border border-black rounded-full shadow-lg flex items-center justify-center relative transition-transform duration-500 ${
              hoveredIndex === 5 ? "scale-110 rotate-12" : ""
            }`}
          >
            <div className="absolute inset-2 border border-dashed border-spider-red/30 rounded-full" />
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-spider-red to-red-800 border border-black flex items-center justify-center shadow-md relative overflow-hidden group-hover:animate-pulse">
              <svg viewBox="0 0 100 100" className="w-12 h-12 text-white fill-current drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                <path d="M50 15 L53 35 L78 20 L60 48 L93 55 L60 62 L80 85 L53 72 L50 95 L47 72 L20 85 L40 62 L7 55 L40 48 L22 20 L47 35 Z" />
              </svg>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="inside" className="py-24 md:py-36 bg-[#0a0e27] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,42,74,0.15)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 bg-spider-red text-white font-mono text-[10px] font-black px-3 py-1 rounded border-2 border-black tracking-widest uppercase mb-4 shadow-[3px_3px_0px_#000]">
            <Package size={12} /> UNBOXING COLECIONÁVEL
          </div>
          <h2 className="font-montserrat font-black text-4xl md:text-6xl uppercase tracking-tighter text-white mb-6">
            DENTRO DO <span className="text-spider-red">BOXSET</span>
          </h2>
          <p className="text-spider-gray text-base md:text-lg leading-relaxed font-light">
            Cada item desta coleção limitada é feito com materiais luxuosos e de alta durabilidade, celebrando décadas do legado do Homem-Aranha. Selecione um item para inspecionar.
          </p>
        </div>

        {/* Catalog Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer flex flex-col h-full bg-[#0b0f2a] border-4 border-black hover:border-spider-red rounded-2xl p-5 transition-all duration-300 shadow-[8px_8px_0px_#000] hover:shadow-[12px_12px_0px_rgba(217,37,39,0.2)] hover:-translate-y-1"
            >
              {/* Category */}
              <div className="flex justify-between items-center mb-4 border-b border-black/25 pb-3">
                <span className="font-mono text-[10px] tracking-[0.2em] text-spider-red uppercase font-black">
                  {item.category}
                </span>
                {item.badge && (
                  <span className="bg-white text-black font-montserrat text-[8px] font-black px-2 py-0.5 tracking-wider uppercase border border-black rounded-sm">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Graphic Visual Representation Container */}
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/40 border border-white/5 mb-6">
                {item.visual}
              </div>

              {/* Text */}
              <h3 className="font-montserrat font-black text-xl text-white group-hover:text-spider-red transition-colors duration-300 mb-2 uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-spider-gray text-xs md:text-sm font-light leading-relaxed mb-6 flex-1">
                {item.shortDesc}
              </p>

              {/* CTA link */}
              <div className="flex items-center gap-2 text-xs font-montserrat font-black uppercase tracking-widest text-[#ccff00] group-hover:underline transition-all duration-300">
                <span>INSPECIONAR ITEM</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dynamic Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-spider-black/90 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl bg-[#090d24] border-4 border-black rounded-2xl shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 text-spider-gray hover:text-spider-red p-2 z-20 transition-colors duration-300 cursor-pointer"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              {/* Graphic Visual side */}
              <div className="bg-black/60 p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-black relative min-h-[300px] md:min-h-0">
                <div className="absolute inset-0 halftone-dark opacity-10" />
                <div className="w-full max-w-[280px] aspect-[4/5] scale-110">
                  {selectedItem.visual}
                </div>
              </div>

              {/* Description side */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="font-mono text-xs tracking-[0.2em] text-spider-red uppercase font-black mb-2">
                  {selectedItem.category}
                </span>
                <h3 className="font-montserrat font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-4">
                  {selectedItem.title}
                </h3>
                <p className="text-spider-gray text-sm font-light leading-relaxed mb-6">
                  {selectedItem.longDesc}
                </p>

                {/* Specs List */}
                <h4 className="font-montserrat font-black text-xs uppercase tracking-widest text-[#ccff00] mb-3 flex items-center gap-2 border-b border-white/5 pb-2">
                  <Sparkles size={12} className="text-[#ccff00]" /> ESPECIFICAÇÕES
                </h4>
                <ul className="space-y-2.5 mb-8">
                  {selectedItem.specs.map((spec, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-spider-gray font-light">
                      <span className="w-1.5 h-1.5 bg-spider-red rounded-full mt-1.5 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full px-6 py-4 bg-[#ccff00] hover:bg-[#b5e000] text-black font-montserrat font-black text-xs uppercase tracking-widest transition-all duration-300 rounded border-2 border-black text-center shadow-md cursor-pointer"
                >
                  CONFIRMAR DETALHES
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
