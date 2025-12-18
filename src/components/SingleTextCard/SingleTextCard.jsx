import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import './SingleTextCard.css';

const SingleTextCard = ({ data }) => {
  const { bannerSrc, SceneCardTitle, SceneCardSubTitle, mainText } = data;

  return (
    <motion.div 
      className="single-text-card"
      initial={{ scale: 0.8, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.8, opacity: 0, y: 50 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
    >
      <div className="stc-border-top"></div>
      <div className="stc-border-bottom"></div>

      <div className="single-text-card__inner">
        <div className="single-text-card__image-col">
           <div className="stc-image-wrapper">
              <img src={bannerSrc} alt={SceneCardTitle} />
              <div className="stc-overlay"></div>
           </div>
        </div>

        <div className="single-text-card__content-col">
           <div className="stc-header">
              <h2 className="stc-title">{SceneCardTitle}</h2>
              <div className="stc-line"></div>
              <h3 className="stc-subtitle">{SceneCardSubTitle}</h3>
           </div>
           
           <div className="stc-body">
              <p>{mainText}</p>
           </div>

           <div className="stc-footer">
              <span>CLASSIFIED INFO</span>
              <span>// 044-21-X</span>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SingleTextCard;