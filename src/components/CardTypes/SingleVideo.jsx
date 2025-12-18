import React from 'react';
import './CardTypes.css';

const SingleVideo = ({ src }) => {
  return (
    <div className="single-video-card">
      <div className="single-video-card__frame">
        <video 
          src={src} 
          className="single-video-card__video" 
          autoPlay 
          muted 
          loop 
          playsInline 
        />
        <div className="single-video-card__scanlines"></div>
        <div className="corner corner-tl"></div>
        <div className="corner corner-tr"></div>
        <div className="corner corner-bl"></div>
        <div className="corner corner-br"></div>
      </div>
      <div className="single-video-card__label">PREVIEW SYSTEM</div>
    </div>
  );
};

export default SingleVideo;