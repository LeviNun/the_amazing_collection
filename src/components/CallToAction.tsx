"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Sparkles, X, ShoppingCart, Tag, Check } from "lucide-react";
import { DetailedSpiderWeb } from "./HeroSection";

interface ShopItem {
  id: number;
  title: string;
  year: string;
  price: string;
  badge: string;
  src: string;
  desc: string;
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: 1,
    title: "Amazing Fantasy #15",
    year: "1962",
    price: "$45.00",
    badge: "ESTREIA HISTÓRICA",
    src: "/classic_1962.jpg",
    desc: "Primeira aparição do Homem-Aranha. Cópia de arquivo em estilo polpa vintage.",
  },
  {
    id: 2,
    title: "Amazing Spider-Man #121",
    year: "1973",
    price: "$39.00",
    badge: "TRAGÉDIA DE BRONZE",
    src: "/tragedy_1973.jpg",
    desc: "A morte de Gwen Stacy. Edição histórica crucial de transição.",
  },
  {
    id: 3,
    title: "Secret Wars #8",
    year: "1984",
    price: "$39.00",
    badge: "TRAJE NEGRO",
    src: "/symbiote_1984.jpg",
    desc: "Estreia do traje simbionte alienígena. Arte de capa de alto contraste.",
  },
  {
    id: 4,
    title: "Amazing Spider-Man #300",
    year: "1988",
    price: "$42.00",
    badge: "ORIGEM DO VENOM",
    src: "/venom_1988.jpg",
    desc: "Capa lendária de Todd McFarlane. Compilação da primeira aparição do Venom.",
  },
  {
    id: 5,
    title: "Ultimate Fallout #4",
    year: "2011",
    price: "$35.00",
    badge: "MILES MORALES",
    src: "/miles_2011.jpg",
    desc: "Primeira aparição de Miles Morales. Estilo moderno do Brooklyn.",
  },
  {
    id: 6,
    title: "Spider-Man 2099 #1",
    year: "2099",
    price: "$35.00",
    badge: "MIGUEL O'HARA",
    src: "/future_1992.jpg",
    desc: "Estreia futurista do cyber Homem-Aranha de Nueva York. Detalhe holográfico.",
  },
];

export default function CallToAction() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>("Box Set Completo The Amazing");
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [collectorId, setCollectorId] = useState("");
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});

  const cartCount = Object.keys(addedItems).length;

  const resetModal = () => {
    setModalOpen(false);
    setReservationSuccess(false);
    setFormData({ name: "", email: "" });
    setCollectorId("");
  };

  const handleOpenModal = (productName: string) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setCollectorId(`MARVEL-COL-${randomNum}`);
    setSelectedProduct(productName);
    setModalOpen(true);
  };

  const handleAddToCart = (id: number) => {
    if (addedItems[id]) return;
    setAddedItems((prev) => ({ ...prev, [id]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setReservationSuccess(true);
    }
  };

  return (
    <section id="reserve" className="py-24 md:py-36 bg-[#ecdcb9] relative overflow-hidden flex flex-col justify-center items-center">
      {/* Background web decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,14,39,0.03)_0%,transparent_75%)] pointer-events-none" />

      {/* Main Header */}
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 mb-20">
        <span className="font-mono text-xs md:text-sm tracking-[0.4em] text-spider-red uppercase font-black block mb-4">
          LOJA DE PRÉ-VENDA
        </span>
        
        <h2 className="font-montserrat font-black text-4xl md:text-7xl uppercase tracking-tighter text-black mb-6 leading-none">
          GARANTA O SEU <span className="text-spider-red drop-shadow-[0_0_15px_rgba(217,37,39,0.15)]">CAPÍTULO.</span>
        </h2>

        <p className="text-black/70 text-base md:text-lg leading-relaxed font-light max-w-xl mx-auto">
          Reserve edições individuais de quadrinhos históricos com texturas vintage de polpa ou compre na pré-venda o lendário Box Set completo.
        </p>

        {cartCount > 0 && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full font-mono text-[10px] tracking-widest font-bold"
          >
            <ShoppingCart size={12} className="text-[#ccff00]" />
            <span>RESUMO DO CARRINHO: {cartCount} HQ(S) ADICIONADA(S)</span>
          </motion.div>
        )}
      </div>

      {/* SHOP CATALOG GRID */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 w-full mb-20 relative z-10">
        {SHOP_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-black rounded-lg p-5 flex flex-col justify-between shadow-xl transition-all duration-300 hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:border-spider-red"
          >
            {/* Header info */}
            <div className="flex justify-between items-center mb-4">
              <span className="bg-spider-red/10 text-spider-red font-mono text-[9px] font-black px-2 py-0.5 rounded border border-spider-red/20 uppercase tracking-widest">
                {item.badge}
              </span>
              <span className="font-mono text-xs font-bold text-black/50">
                {item.year}
              </span>
            </div>

            {/* Cover art image container */}
            <div className="w-full aspect-[3/4] bg-zinc-100 border border-black/10 rounded overflow-hidden mb-5 relative group">
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/[0.03] pointer-events-none" />
            </div>

            {/* Product details */}
            <div className="flex-1 mb-5">
              <h4 className="font-montserrat font-extrabold text-lg text-black uppercase tracking-tight leading-none mb-2">
                {item.title}
              </h4>
              <p className="text-black/60 text-xs font-light leading-relaxed">
                {item.desc}
              </p>
            </div>

            {/* Pricing & CTA */}
            <div className="flex items-center justify-between border-t border-black/5 pt-4">
              <div className="flex items-center gap-1">
                <Tag size={12} className="text-spider-red" />
                <span className="font-montserrat font-black text-lg text-black">
                  {item.price}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleAddToCart(item.id)}
                  className={`px-4 py-2.5 font-montserrat font-extrabold text-[10px] uppercase tracking-wider rounded border-2 border-black transition-all ${
                    addedItems[item.id]
                      ? "bg-black text-[#ccff00]"
                      : "bg-white text-black hover:bg-black hover:text-white"
                  } cursor-pointer`}
                >
                  {addedItems[item.id] ? <Check size={10} className="inline mr-1" /> : ""}
                  {addedItems[item.id] ? "ADICIONADO" : "ADD AO CARRINHO"}
                </button>
                <button
                  onClick={() => handleOpenModal(item.title)}
                  className="px-4 py-2.5 bg-spider-red text-white border-2 border-black rounded font-montserrat font-extrabold text-[10px] uppercase tracking-wider hover:bg-spider-red/95 cursor-pointer shadow-md"
                >
                  COMPRAR
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* THE BOX SET COMPLETE BUNDLE BLOCK (Redesigned as Interactive Box Set Showcase) */}
      {/* THE BOX SET COMPLETE BUNDLE BLOCK (Redesigned as Interactive Vintage Box Set Showcase) */}
      <div className="max-w-6xl mx-auto w-full px-6 relative z-10 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white rounded-2xl border-4 border-black p-8 md:p-12 relative overflow-hidden shadow-2xl flex flex-col xl:flex-row gap-12 items-center"
        >
          {/* Halftone texture overlay */}
          <div className="absolute inset-0 halftone-dark opacity-10 pointer-events-none" />

          {/* Left info column */}
          <div className="flex-1 relative z-10">
            <span className="font-mono text-xs text-spider-yellow tracking-widest uppercase font-bold block mb-2">
              O COLECIONÁVEL DEFINITIVO
            </span>
            <h3 className="font-montserrat font-black text-3xl md:text-5xl uppercase tracking-tighter leading-none mb-4">
              O BOX SET COMPLETO <br />
              <span className="text-spider-red drop-shadow-[0_0_15px_rgba(217,37,39,0.3)]">THE AMAZING</span>
            </h3>
            <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed mb-6">
              O arquivo supremo do colecionador. Garanta todas as 6 edições fac-símile clássicas guardadas dentro de um box expositor de aço premium, completo com brindes exclusivos.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-2 text-xs text-white/80 font-light">
                <span className="w-1.5 h-1.5 bg-spider-red rounded-full mt-1.5 shrink-0" />
                <span>6x Réplicas de HQs Vintage</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-white/80 font-light">
                <span className="w-1.5 h-1.5 bg-spider-red rounded-full mt-1.5 shrink-0" />
                <span>Expositor de Aço Personalizado</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-white/80 font-light">
                <span className="w-1.5 h-1.5 bg-spider-red rounded-full mt-1.5 shrink-0" />
                <span>Pin de Teia em Esmalte Escovado</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-white/80 font-light">
                <span className="w-1.5 h-1.5 bg-spider-red rounded-full mt-1.5 shrink-0" />
                <span>Compilação Capa Dura Numerada</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-6 border-t border-white/10 pt-6">
              <div>
                <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block mb-1">
                  PREÇO ESPECIAL DO PACOTE
                </span>
                <span className="font-montserrat font-black text-3xl md:text-4xl text-[#ccff00]">
                  $249.00
                </span>
              </div>
              <button
                onClick={() => handleOpenModal("Complete Amazing Box Set")}
                className="sm:ml-auto px-6 py-3.5 bg-spider-red hover:bg-spider-red/80 text-white font-montserrat font-black text-[10px] uppercase tracking-widest transition-all duration-300 rounded border-2 border-white/20 shadow-[0_0_20px_rgba(217,37,39,0.4)] cursor-pointer"
              >
                RESERVAR BOX COMPLETO
              </button>
            </div>
          </div>

          {/* Right column: Interactive 3D-like Box Fan-Out Showcase */}
          <div className="w-full xl:w-[480px] h-[340px] flex flex-col justify-center items-center relative overflow-visible mt-12 xl:mt-0 select-none">
            {/* The physical Box container graphic (Cardboard / Kraft shipping box style) */}
            <div className="relative w-80 h-48 bg-[#c49868] border-4 border-black rounded-xl shadow-[8px_8px_0px_#000] flex flex-col justify-between p-5 z-20 overflow-hidden group/box">
              {/* Cardboard texture overlay (halftone + paper feel) */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.06)_1.5px,transparent_1.5px)] bg-[size:12px_12px] pointer-events-none" />
              
              {/* Cardboard box flap seams */}
              <div className="absolute top-1/2 inset-x-0 h-[2px] bg-black/20" /> {/* horizontal crease */}
              <div className="absolute left-1/2 -translate-x-1/2 inset-y-0 w-[2px] bg-black/20" /> {/* vertical seam */}

              {/* Cardboard box tape details */}
              <div className="absolute top-0 inset-x-0 h-4 bg-[#7a5c3e]/30 border-b border-black/10" /> {/* Top tape */}
              <div className="absolute left-1/2 -translate-x-1/2 inset-y-0 w-8 bg-[#a87f52] border-x border-black/10 z-0" /> {/* Vertical shipping tape */}

              {/* Stenciled bold black spider logo */}
              <svg viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 text-black/75 drop-shadow-[0_1px_1px_rgba(255,255,255,0.2)] fill-current pointer-events-none z-10">
                <circle cx="50" cy="40" r="4.5" />
                <ellipse cx="50" cy="55" rx="7" ry="11" />
                <path d="M 45 40 Q 30 35 22 45" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 44 48 Q 26 46 18 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 44 56 Q 26 58 20 74" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 45 64 Q 30 72 26 84" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 55 40 Q 70 35 78 45" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 56 48 Q 74 46 82 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 56 56 Q 74 58 80 74" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 55 64 Q 70 72 74 84" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
              </svg>

              {/* Shipping label (Sticker on top-left) */}
              <div className="absolute top-3 left-3 bg-white text-black p-1.5 border-2 border-black font-mono text-[7px] leading-tight uppercase tracking-tighter shadow-md rotate-[-2deg] z-10 max-w-[130px] select-none">
                <div className="border-b border-black pb-0.5 mb-0.5 font-black text-[6px]">WEB-LINE EXPRESS</div>
                <div>TO: PETER PARKER</div>
                <div>20 Ingram St, Queens NY</div>
                <div className="font-mono font-black mt-0.5 text-[5px]">BARCODE: ||||||||||||||</div>
              </div>

              {/* Red Collector Stamp (bottom-right) */}
              <div className="absolute bottom-3 right-3 bg-spider-red text-white p-1 rounded-full border border-black font-montserrat font-black text-[7px] tracking-widest uppercase rotate-[8deg] z-10 shadow-md">
                LTD #500
              </div>

              {/* Fragile / Handle with care stamp */}
              <div className="absolute bottom-3 left-3 border border-black/40 text-black/60 px-1 py-0.5 font-mono text-[6px] font-bold uppercase tracking-wide z-10 rotate-[-5deg]">
                FRÁGIL
              </div>

              {/* Box opening shadow effect */}
              <div className="absolute inset-x-0 top-0 h-2.5 bg-black/40 shadow-[0_3px_5px_rgba(0,0,0,0.8)] z-10" />
            </div>

            {/* The Fanned Comic Covers emerging from the Box */}
            <div className="absolute top-4 w-full h-[220px] flex justify-center items-end pointer-events-auto z-10">
              {SHOP_ITEMS.map((item, idx) => {
                // Calculate fan offsets
                const total = SHOP_ITEMS.length;
                const mid = (total - 1) / 2;
                const offset = idx - mid; // -2.5, -1.5, -0.5, 0.5, 1.5, 2.5
                
                // Rotations: -15deg, -9deg, -3deg, 3deg, 9deg, 15deg
                const rotateVal = offset * 6.5; 
                // Translations
                const xVal = offset * 42;
                // Hover transforms: cards translate further up and spread wider
                const yVal = -85; // baseline lift out of the box
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
                    whileInView={{
                      opacity: 1,
                      x: xVal,
                      y: yVal,
                      rotate: rotateVal,
                      zIndex: idx + 1
                    }}
                    viewport={{ once: true }}
                    whileHover={{
                      y: yVal - 50,
                      x: xVal * 1.15,
                      scale: 1.15,
                      zIndex: 100,
                      transition: { duration: 0.3 }
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 18, delay: idx * 0.08 }}
                    onClick={() => handleOpenModal(item.title)}
                    className="absolute w-28 h-42 bg-white border-2 border-black rounded p-0.5 shadow-xl cursor-pointer origin-bottom transition-shadow hover:shadow-[0_20px_35px_rgba(0,0,0,0.5)] group/cover overflow-hidden"
                  >
                    <div className="relative w-full h-full overflow-hidden">
                      <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                      
                      {/* Dark overlay */}
                      <div className="absolute inset-0 bg-black/5 group-hover/cover:bg-transparent transition-colors duration-300" />
                      
                      {/* Premium Price Tag Badge */}
                      <div className="absolute -top-1.5 -right-1.5 bg-spider-red text-white border-2 border-black rounded-full w-10 h-10 flex flex-col justify-center items-center shadow-lg transform rotate-6 scale-90 group-hover/cover:scale-105 group-hover/cover:rotate-12 transition-all duration-300">
                        <span className="font-mono text-[5px] font-bold text-spider-yellow uppercase leading-none mb-0.5">PREÇO</span>
                        <span className="font-montserrat font-black text-[10px] leading-none">{item.price.replace(".00", "")}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Instruction badge */}
            <div className="absolute bottom-2 bg-black/85 border border-white/10 px-3 py-1 rounded-full text-center z-30 font-mono text-[8px] text-spider-yellow tracking-widest uppercase pointer-events-none">
              Passe o mouse nas capas para ver os preços
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pre-order allocation modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetModal}
              className="absolute inset-0 bg-spider-black/95 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-md bg-[#090d24] border border-spider-red/20 rounded-lg p-8 md:p-10 shadow-2xl z-10 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  resetModal();
                }}
                className="absolute top-4 right-4 text-spider-gray hover:text-spider-red p-2 transition-colors duration-300 cursor-pointer"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {!reservationSuccess ? (
                <>
                  <div className="text-center mb-8">
                    <ShieldCheck size={40} className="text-spider-red mx-auto mb-3" />
                    <h3 className="font-montserrat font-black text-2xl text-white uppercase tracking-tight leading-none">
                      RESERVA DE COLECIONADOR
                    </h3>
                    <p className="text-spider-gray text-xs font-light mt-2 leading-relaxed">
                      Solicitação de reserva para: <strong className="text-spider-yellow">{selectedProduct}</strong>
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-spider-red font-bold uppercase mb-2">
                        NOME COMPLETO
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-spider-black/50 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-spider-red transition-colors duration-300 font-light"
                        placeholder="Ex: Peter Parker"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono tracking-widest text-spider-red font-bold uppercase mb-2">
                        ENDEREÇO DE E-MAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-spider-black/50 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-spider-red transition-colors duration-300 font-light"
                        placeholder="Ex: peter@dailybugle.com"
                      />
                    </div>

                    <div className="bg-spider-blue/20 border border-white/5 rounded p-3 text-center">
                      <span className="font-mono text-[9px] text-spider-gray block">ID DE REFERÊNCIA TEMPORÁRIO</span>
                      <span className="font-mono text-sm text-spider-yellow font-bold tracking-widest mt-1 block">
                        {collectorId}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-spider-red hover:bg-spider-red/80 text-white font-montserrat font-bold text-xs uppercase tracking-widest transition-all duration-300 rounded shadow-[0_0_15px_rgba(217,37,39,0.3)] cursor-pointer"
                    >
                      Confirmar Reserva
                    </button>
                  </form>
                </>
              ) : (
                /* Success Digital Ticket */
                <div className="text-center py-4 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-spider-yellow/10 flex items-center justify-center mb-6">
                    <Sparkles size={28} className="text-spider-yellow animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                  
                  <h3 className="font-montserrat font-black text-2xl text-white uppercase tracking-tight mb-2 leading-none">
                    RESERVA CONFIRMADA
                  </h3>
                  <p className="text-spider-gray text-xs font-light leading-relaxed mb-6">
                    Sua reserva para <strong>{selectedProduct}</strong> foi garantida na fila. Um e-mail de confirmação foi enviado.
                  </p>

                  <div className="w-full bg-gradient-to-tr from-zinc-800 via-zinc-900 to-zinc-950 border border-spider-yellow/30 rounded-lg p-5 text-left relative overflow-hidden shadow-2xl mb-8">
                    <div className="absolute inset-0 halftone-dark opacity-10 pointer-events-none" />
                    
                    <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                      <span className="font-mono text-[8px] text-spider-yellow tracking-widest font-bold">ARQUIVO DIGITAL MARVEL</span>
                      <span className="font-mono text-[7px] text-white/40">FILA: ETAPA_1</span>
                    </div>
                    
                    <span className="font-mono text-[8px] text-spider-red block tracking-widest font-bold">DETALHES DA RESERVA</span>
                    <span className="font-montserrat font-bold text-base text-white block mt-1 uppercase tracking-tight leading-none">
                      {formData.name}
                    </span>
                    <span className="text-[9px] text-[#ccff00] font-mono block mt-1 uppercase">
                      {selectedProduct}
                    </span>
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div>
                        <span className="font-mono text-[7px] text-white/40 block">CÓDIGO DE COLECIONADOR</span>
                        <span className="font-mono text-[9px] text-white font-bold tracking-wider mt-0.5 block">{collectorId}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[7px] text-white/40 block">PASSE DA FILA</span>
                        <span className="font-mono text-[9px] text-spider-yellow font-bold mt-0.5 block">PASSE CONFIRMADO</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      resetModal();
                    }}
                    className="px-8 py-3 bg-spider-red hover:bg-spider-red/80 text-white font-montserrat font-bold text-xs uppercase tracking-widest transition-all duration-300 rounded-sm cursor-pointer"
                  >
                    Fechar Janela
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
