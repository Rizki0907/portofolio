import Dock from "./Dock/Dock";
import { VscHome, VscArchive, VscAccount } from "react-icons/vsc";

const Footer = () => {
  const items = [
    { 
      icon: <VscHome size={18} />, 
      label: "Home", 
      onClick: () => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }) 
    },
    { 
      icon: <VscAccount size={18} />, 
      label: "About Me", 
      onClick: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) 
    },
    { 
      icon: <VscArchive size={18} />, 
      label: "Project", 
      onClick: () => document.getElementById("project")?.scrollIntoView({ behavior: "smooth" }) 
    },
  ];

  return (
    <div className="mt-32 pb-8 flex flex-col items-center relative z-10">
      {/* Flex container adaptif */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 border-t border-zinc-800 pt-8">
        
        {/* Copyright / Nama - Kiri */}
        <p className="text-sm text-zinc-500 font-mono order-2 md:order-1">
          © {new Date().getFullYear()} Rizki Piji Fathoni. All Rights Reserved.
        </p>

        {/* Dock Navigasi - Kanan */}
        <div className="order-1 md:order-2">
          <Dock 
            items={items}
            panelHeight={40}
            baseItemSize={50}
            magnification={70}
          />
        </div>

      </div>
    </div>
  );
};

export default Footer;