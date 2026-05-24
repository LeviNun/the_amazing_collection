"use client";

import { useState } from "react";
import { Mail, ArrowRight, ShieldAlert } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-spider-black border-t border-white/5 py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 halftone-dark opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start mb-16 pb-16 border-b border-white/5">
          
          {/* Logo and Brand desc */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 100 100" className="w-8 h-8 text-spider-red">
                <path d="M50 5 L55 35 L85 25 L65 45 L95 50 L65 55 L85 75 L55 65 L50 95 L45 65 L15 75 L35 55 L5 50 L35 45 L15 25 L45 35 Z" fill="currentColor"/>
              </svg>
              <span className="font-montserrat font-black text-lg uppercase tracking-tight text-white">
                The Amazing <span className="text-spider-red">Collection</span>
              </span>
            </div>
            <p className="text-spider-gray text-xs md:text-sm font-light leading-relaxed max-w-sm">
              Uma campanha oficial comemorando décadas de narrativas lendárias. Produzida sob rigorosos controles de qualidade para colecionadores de todo o mundo.
            </p>
          </div>

          {/* Links Column */}
          <div className="grid grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] tracking-widest text-spider-red font-bold uppercase mb-2">
                COLEÇÃO
              </span>
              {["Visão Geral", "A Evolução", "Conteúdo do Box", "Momentos Lendários"].map((lnk) => (
                <a
                  key={lnk}
                  href={`#${lnk.toLowerCase().replace(/ /g, "")}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const cleanId = lnk === "Visão Geral" ? "#home" : lnk === "A Evolução" ? "#evolution" : lnk === "Conteúdo do Box" ? "#inside" : "#moments";
                    const target = document.querySelector(cleanId);
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-spider-gray hover:text-spider-red text-xs transition-colors duration-300 font-light"
                >
                  {lnk}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] tracking-widest text-spider-red font-bold uppercase mb-2">
                OFICIAL
              </span>
              {["Sobre", "Fale Conosco", "Loja do Colecionador", "Imprensa Marvel"].map((lnk) => (
                <a
                  key={lnk}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-spider-gray hover:text-spider-red text-xs transition-colors duration-300 font-light"
                >
                  {lnk}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[9px] tracking-widest text-spider-red font-bold uppercase mb-1">
              BOLETIM MARVEL
            </span>
            <p className="text-spider-gray text-xs font-light leading-relaxed mb-1">
              Receba notificações sobre lançamentos de séries lendárias e lotes limitados exclusivos de box sets.
            </p>
            
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-white/10 focus-within:border-spider-red transition-colors duration-300 py-1.5">
                <Mail size={16} className="text-white/40 mr-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-xs text-white focus:outline-none w-full font-light"
                  placeholder="Seu endereço de e-mail"
                />
                <button
                  type="submit"
                  className="text-spider-gray hover:text-spider-red p-1.5 transition-colors duration-300"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <span className="text-spider-yellow font-mono text-[10px] tracking-wider flex items-center gap-2">
                ✓ CADASTRO DE RESERVA CONFIRMADO
              </span>
            )}
          </div>
        </div>

        {/* Lower Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {/* Social icons */}
          <div className="flex gap-6 items-center">
            {[
              { 
                icon: (
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                ),
                label: "Instagram" 
              },
              { 
                icon: (
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ),
                label: "Twitter" 
              },
              { 
                icon: (
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                ),
                label: "Youtube" 
              },
            ].map((soc) => (
              <a
                key={soc.label}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-white/40 hover:text-spider-red transition-colors duration-300"
                aria-label={soc.label}
              >
                {soc.icon}
              </a>
            ))}
          </div>

          {/* Copyrights */}
          <div className="flex flex-col items-center sm:items-end gap-2">
            <span className="font-mono text-[9px] text-white/30 text-center sm:text-right">
              © 2024 Marvel Studios. The Amazing Collection. Todos os direitos reservados.
            </span>
            <span className="font-mono text-[8px] text-white/20 text-center sm:text-right flex items-center gap-1.5">
              <ShieldAlert size={8} /> CAMPANHA FICTÍCIA E CLASSIFICADA DE FÃS APENAS PARA FINS DE DESIGN.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
