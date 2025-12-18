import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import "./SceneMap.css";

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="#66FCF1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SceneMap = ({ isOpen, onClose, onSelectScene, currentSceneIndex, waypoints }) => {
  
  const overlayVariants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    visible: { opacity: 1, backdropFilter: "blur(8px)", transition: { duration: 0.4 } },
    exit: { opacity: 0, backdropFilter: "blur(0px)", transition: { duration: 0.3, delay: 0.1 } }
  };

  const containerVariants = {
    hidden: { scale: 0.9, opacity: 0, y: 20 },
    visible: { 
      scale: 1, opacity: 1, y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, delay: 0.1, staggerChildren: 0.05 }
    },
    exit: { scale: 0.95, opacity: 0, y: 20, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -30 },
    visible: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="scene-map-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.div 
            className="scene-map-container"
            variants={containerVariants}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="scene-map-header">
              <h2 className="scene-map-title">SELECT DESTINATION</h2>
              <div className="scene-map-decoration-line"></div>
              <button className="scene-map-close-btn" onClick={onClose}>
                <span className="btn-label">CLOSE</span>
                <div className="btn-icon scene-map-btn-icon">
                    <CloseIcon />
                </div>
              </button>
            </div>

            <div className="scene-map-grid">
              {waypoints && waypoints.map((scene, index) => {
                const isActive = index === currentSceneIndex;
                
                return (
                  <motion.div
                    key={scene.id || index}
                    className={`hex-item-wrapper ${isActive ? "active" : ""}`}
                    variants={itemVariants}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectScene(index);
                    }}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="hex-content">
                      <div className="hex-bg"></div>
                      <div className="hex-inner">
                        <span className="hex-number">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="hex-title">
                          {scene.title} {scene.subtitle}
                        </span>
                      </div>
                      <div className="hex-borders"></div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            <div className="scene-map-footer">
               <span className="system-status">SYSTEM READY // WAITING FOR INPUT</span>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SceneMap;