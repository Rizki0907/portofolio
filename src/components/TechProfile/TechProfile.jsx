import React from "react";
import { FiDatabase, FiCode, FiCpu } from "react-icons/fi";
import "./TechProfile.css";

const TechProfile = () => {
  return (
    <div className="tech-profile-container">
      
      {/* 1. Rotating Tech Rings (Background) */}
      <div className="tech-ring outer-ring"></div>
      <div className="tech-ring middle-ring"></div>
      <div className="tech-ring inner-ring"></div>

      {/* 2. Main Profile Image Wrapper */}
      <div className="profile-wrapper">
        <div className="image-container">
            <img 
              src="./assets/piji4.jpg" 
              alt="Profile" 
              className="profile-img" 
            />
            
            {/* Scanning Line Effect */}
            <div className="scanner-line"></div>
            
            {/* Overlay Gradient */}
            <div className="overlay-glow"></div>
        </div>
      </div>

      {/* 3. Floating Tech Badges (Hiasan Melayang) */}
      <div className="floating-badge badge-1">
        <FiCode className="text-cyan-400" />
        <span>Python</span>
      </div>
      
      <div className="floating-badge badge-2">
        <FiDatabase className="text-emerald-400" />
        <span>Data</span>
      </div>

      <div className="floating-badge badge-3">
        <FiCpu className="text-violet-400" />
        <span>AI</span>
      </div>

    </div>
  );
};

export default TechProfile;