import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { FiArrowUpRight, FiDatabase, FiCode, FiActivity, FiCpu, FiBarChart2, FiLayers } from "react-icons/fi"; 
import "./ChromaGrid.css";

export const ChromaGrid = ({
  items,
  onItemClick,
  className = "",
  radius = 300,
  columns = 3,
  rows = 2,
  damping = 0.45,
  ease = "power3.out",
}) => {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  
  const data = items?.length ? items : [];

  // --- GSAP Mouse Movement Effect ---
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      gsap.to(el, {
        "--x": x,
        "--y": y,
        duration: damping,
        ease: ease,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [damping, ease]);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  // Helper Icon yang lebih variatif
  const getProjectIcon = (title, category = "") => {
    const t = `${title || ""} ${category || ""}`.toLowerCase();
    if (t.includes("gnn") || t.includes("graph") || t.includes("biometric") || t.includes("ai") || t.includes("forecast") || t.includes("prediction") || t.includes("learning")) return <FiCpu />;
    if (t.includes("dashboard") || t.includes("analytics") || t.includes("spatial") || t.includes("poverty") || t.includes("energy")) return <FiBarChart2 />;
    if (t.includes("defect") || t.includes("vision") || t.includes("sound") || t.includes("audio") || t.includes("river") || t.includes("routing")) return <FiActivity />;
    if (t.includes("warehouse") || t.includes("dwh") || t.includes("data")) return <FiDatabase />;
    if (t.includes("app") || t.includes("web")) return <FiLayers />;
    return <FiCode />;
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`} 
      style={{
        "--r": `${radius}px`,
        "--cols": columns,
        "--rows": rows,
      }}
    >
      {data.map((c, i) => (
        <article
          key={i}
          className="chroma-card group cursor-pointer"
          onMouseMove={handleCardMove}
          onClick={() => onItemClick(c)}
          style={{
            "--card-border": c.borderColor || "#8b5cf6",
            // Fallback gradient jika data gradient kosong
            "--card-gradient": c.gradient || `linear-gradient(135deg, ${c.borderColor || '#8b5cf6'}, #000)`,
             height: 'auto', 
             minHeight: '420px'
          }}
        >
            {/* --- BAGIAN VISUAL HEADER (FULL COLOR) --- */}
            <div className="relative w-full h-56 overflow-hidden rounded-t-[18px] border-b border-white/10 group-hover:h-60 transition-all duration-500 ease-in-out">
                
                {/* 1. Background Gradient UTAMA */}
                <div 
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{ 
                        background: c.image ? `url(${c.image}) center/cover` : c.gradient,
                        // Trik: Tambah brightness agar tidak terlalu gelap karena hitam
                        filter: c.image ? 'none' : 'brightness(1.2) saturate(1.2)' 
                    }}
                />
                
                {/* 2. Color Boost Overlay (Agar warna 'borderColor' ikut mewarnai area hitam) */}
                {!c.image && (
                    <div 
                        className="absolute inset-0 opacity-40 mix-blend-screen"
                        style={{ 
                            background: `radial-gradient(circle at center, ${c.borderColor}, transparent 70%)` 
                        }}
                    />
                )}

                {/* 3. CENTER HERO: Simbol Besar Glowing */}
                {!c.image && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                        
                        {/* Lingkaran Glass dengan Border Warna Project */}
                        <div 
                            className="relative flex items-center justify-center w-28 h-28 rounded-full bg-white/5 backdrop-blur-sm border shadow-2xl group-hover:scale-110 transition-transform duration-500"
                            style={{ 
                                borderColor: `${c.borderColor}80`, // Transparan 50%
                                boxShadow: `0 0 30px ${c.borderColor}40` // Glow sesuai warna project
                            }}
                        >
                             {/* Icon Utama */}
                             <div 
                                className="text-6xl drop-shadow-lg"
                                style={{ color: '#fff' }}
                             >
                                {getProjectIcon(c.title, c.category)}
                             </div>
                             
                             {/* Orbit Ring Putih Tipis */}
                             <div className="absolute inset-0 rounded-full border border-white/20 animate-[spin_12s_linear_infinite]" />
                             {/* Orbit Ring Warna Project (Berlawanan Arah) */}
                             <div 
                                className="absolute inset-2 rounded-full border border-dashed opacity-60 animate-[spin_8s_linear_infinite_reverse]"
                                style={{ borderColor: c.borderColor }}
                             />
                        </div>

                    </div>
                )}
                
                {/* Huruf Inisial (Hiasan Background) */}
                {!c.image && (
                     <span className="absolute -bottom-10 -right-2 text-[160px] font-black text-white opacity-[0.07] select-none leading-none pointer-events-none group-hover:translate-x-2 transition-transform duration-500">
                        {c.title ? c.title.charAt(0) : "#"}
                    </span>
                )}

                {/* Badge Prestasi / Konteks */}
                {c.badge && (
                  <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-black/60 backdrop-blur-md text-white border border-white/15">
                    {c.badge}
                  </div>
                )}

                {/* Hover Reveal Button */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 backdrop-blur-[2px]">
                    <div 
                        className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-white px-5 py-2 rounded-full flex items-center gap-2 text-sm font-bold shadow-lg border border-white/20"
                        style={{ background: c.borderColor || '#333' }}
                    >
                        <span>View Details</span>
                        <FiArrowUpRight />
                    </div>
                </div>
            </div>

            {/* --- BAGIAN INFO (FOOTER) --- */}
            <div className="chroma-info flex flex-col justify-between flex-1 relative bg-[#121212] p-6 border-t border-white/5">
                
                <div>
                    <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-[var(--card-border)] transition-colors duration-300">
                        {c.title}
                    </h3>
                    
                    <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed group-hover:text-zinc-300 transition-colors">
                        {c.subtitle}
                    </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        {/* Dot Indicator Warna */}
                        <div 
                            className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]" 
                            style={{ backgroundColor: c.borderColor || 'white', color: c.borderColor }} 
                        />
                        <span className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase truncate max-w-[140px]">
                             {c.category || "Data Science"}
                        </span>
                     </div>
                     <span 
                        className="text-xs font-bold transition-all duration-300 transform group-hover:translate-x-1"
                        style={{ color: c.borderColor || 'white' }}
                     >
                        OPEN PROJECT &rarr;
                     </span>
                </div>
            </div>

        </article>
      ))}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
};

export default ChromaGrid;