import { useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import ShowVideo from '../ShowVideo/ShowVideo';
import SingleTextCard from '../SingleTextCard/SingleTextCard';
import Quiz from '../Quiz/Quiz';
import './HotspotPopup.css';

const HotspotPopup = ({ data, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!data) return null;

  const type = data.type || 'video-card'; 
  
  const handleCloseClick = (e) => {
    e.stopPropagation();
    onClose();
  };

  const renderContent = () => {
    switch (type) {
      case 'video-card':
      case 'video-full':
        return <ShowVideo src={data.videoSrc} poster={data.bannerSrc} />;
      case 'text':
        return <SingleTextCard data={data} />;
      case 'quiz-card':
        return <Quiz data={data} />;
      default:
        return <ShowVideo src={data.videoSrc} poster={data.bannerSrc} />;
    }
  };

  return (
    <motion.div 
      className="hotspot-popup"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="hotspot-popup__backdrop" onClick={onClose}></div>
      
      <button className="hotspot-popup__close-btn" onClick={handleCloseClick}>
        <span className="close-text">CLOSE</span>
        <div className="close-icon">
          <span className="line line-1"></span>
          <span className="line line-2"></span>
        </div>
      </button>

      <div className="hotspot-popup__content" onClick={(e) => e.stopPropagation()}>
        {renderContent()}
      </div>
    </motion.div>
  );
};

export default HotspotPopup;