import React, { useState, useEffect } from 'react';
import { FiX, FiGithub } from 'react-icons/fi'; // Pastikan sudah install: npm install react-icons

const ProjectModal = ({ isOpen, onClose, project }) => {
  // State untuk mengontrol animasi penutupan
  const [isClosing, setIsClosing] = useState(false);

  // Fungsi untuk menangani penutupan dengan animasi
  const handleClose = () => {
    setIsClosing(true);
    // Tunggu animasi selesai (300ms) sebelum memanggil onClose dari props
    setTimeout(() => {
      onClose();
      setIsClosing(false); // Reset state untuk pembukaan berikutnya
    }, 300);
  };

  // Mencegah scroll di background saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null; // Tambahkan !project untuk safety

  return (
    // Overlay
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity duration-300 backdrop-blur-sm"
    >
      {/* Modal Content */}
      <div
        onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat diklik di dalam
        className={`bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-lg transform transition-transform duration-300 ${isClosing ? 'animate-out' : 'animate-in'}`}
        // Gunakan border color dari project jika ingin lebih berwarna:
        style={{ borderColor: project.borderColor || '#333' }} 
      >
        
        {/* --- HEADER VISUAL (Ganti Gambar dengan Gradient + Inisial) --- */}
        {project.image ? (
            <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-56 object-cover rounded-t-2xl"
            />
        ) : (
            <div 
            className="w-full h-56 rounded-t-2xl flex items-center justify-center relative overflow-hidden"
            style={{ 
                background: project.gradient || 'linear-gradient(to right, #333, #000)' 
            }}
            >
                {/* Dekorasi Visual Abstrak (Opsional) */}
                <div className="absolute inset-0 bg-black opacity-10 pattern-dots"></div>

                {/* Inisial Besar sebagai Lambang */}
                <h1 className="text-8xl font-black text-white opacity-20 select-none">
                    {project.title ? project.title.charAt(0) : '#'}
                </h1>
            </div>
        )}

        <div className="p-8 flex flex-col gap-4">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-1">{project.title}</h2>
                    <p className="text-sm font-medium opacity-70" style={{ color: project.borderColor || '#a1a1aa' }}>
                        {project.subtitle}
                    </p>
                </div>
                <button
                    onClick={handleClose}
                    className="text-zinc-400 hover:text-white transition-colors p-2 rounded-full hover:bg-zinc-800"
                >
                    <FiX size={24} />
                </button>
            </div>

            {/* --- GARIS PEMISAH --- */}
            <hr className="border-zinc-800 my-2" />

            {/* --- DESKRIPSI LENGKAP --- */}
            <p className="text-zinc-300 text-base leading-relaxed text-justify">
                {project.fullDescription}
            </p>

            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 font-bold p-4 px-6 rounded-xl w-full cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-violet-500/20"
                style={{ 
                    backgroundColor: project.borderColor || '#7c3aed', // Pakai warna spesifik project
                    color: '#fff'
                }}
            >
                <FiGithub size={20} />
                <span>View Source Code</span>
            </a>
        </div>
      </div>

       {/* CSS untuk animasi */}
      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
        
        @keyframes scaleOut {
          from { transform: scale(1); opacity: 1; }
          to { transform: scale(0.95); opacity: 0; }
        }
        .animate-out {
          animation: scaleOut 0.3s ease-in forwards;
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;