import React, { useState } from "react";
import { FiMail, FiSmartphone, FiLinkedin, FiGithub, FiInstagram, FiCopy, FiExternalLink, FiCheck } from "react-icons/fi";
import "./Contact.css";

const contactData = [
  {
    id: "email",
    icon: <FiMail />,
    label: "Email",
    value: "rizkipiji0907@gmail.com",
    action: "copy",
    color: "#ef4444", // Merah
  },
  {
    id: "phone",
    icon: <FiSmartphone />,
    label: "WhatsApp",
    value: "+62 895-2902-3110",
    action: "copy",
    color: "#22c55e", // Hijau WA
  },
  {
    id: "linkedin",
    icon: <FiLinkedin />,
    label: "LinkedIn",
    value: "linkedin.com/in/rizkipiji", // Ganti dengan link aslimu
    link: "www.linkedin.com/in/rizki-piji-fathoni-951b38377",
    action: "link",
    color: "#0ea5e9", // Biru LinkedIn
  },
  {
    id: "github",
    icon: <FiGithub />,
    label: "GitHub",
    value: "github.com/pijizzz",
    link: "https://github.com/Rizki0907",
    action: "link",
    color: "#f5f5f5", // Putih GitHub
  },
  {
    id: "instagram",
    icon: <FiInstagram />,
    label: "Instagram",
    value: "@pijizzz",
    link: "https://instagram.com/pijizzz",
    action: "link",
    color: "#d946ef", // Ungu IG
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(null);

  const handleAction = (item) => {
    if (item.action === "copy") {
      navigator.clipboard.writeText(item.value);
      setCopied(item.id);
      setTimeout(() => setCopied(null), 2000);
    } else if (item.action === "link") {
      window.open(item.link, "_blank");
    }
  };

  return (
    <div className="contact-grid">
      {contactData.map((item) => (
        <div
          key={item.id}
          className="contact-card group"
          onClick={() => handleAction(item)}
          style={{ "--accent-color": item.color }}
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-[var(--accent-color)] opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl" />
          
          {/* Icon Section */}
          <div className="contact-icon-box">
            <span className="text-3xl text-[var(--accent-color)] drop-shadow-[0_0_10px_var(--accent-color)]">
              {item.icon}
            </span>
          </div>

          {/* Text Section */}
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
              {item.label}
            </span>
            <span className="text-lg font-semibold text-white truncate group-hover:text-[var(--accent-color)] transition-colors">
              {item.value}
            </span>
          </div>

          {/* Action Icon (Copy/Link) */}
          <div className="text-zinc-500 group-hover:text-white transition-colors">
            {copied === item.id ? (
              <div className="flex items-center gap-1 text-green-400 text-xs font-bold bg-green-400/10 px-2 py-1 rounded-full">
                <FiCheck /> Copied
              </div>
            ) : item.action === "copy" ? (
              <FiCopy className="w-5 h-5 opacity-50 group-hover:opacity-100" />
            ) : (
              <FiExternalLink className="w-5 h-5 opacity-50 group-hover:opacity-100" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Contact;