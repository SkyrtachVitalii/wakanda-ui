import React, { useState, useEffect } from "react";
import "./SceneCard.css";

const SceneCard = ({ info, bgImage }) => {
  const [showVideo, setShowVideo] = useState(false);
  const { SceneCardTitle, SceneCardSubTitle, videoSrc, bannerSrc } = info;

  useEffect(() => {
    if (!videoSrc) return;

    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [videoSrc]);

  return (
    <div className="scene-card">
      <div className="scene-card__inner">
        <div className="scene-card__media">
          <img
            src={bannerSrc || bgImage}
            alt=""
            className={`scene-card__img ${showVideo ? "hidden" : "visible"}`}
          />

          {videoSrc && (
            <video
              className={`scene-card__video ${
                showVideo ? "visible" : "hidden"
              }`}
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
            />
          )}

          <div className="scene-card__scanlines"></div>
          <div className="scene-card__overlay"></div>
        </div>

        <div className="scene-card__border">
          <div className="scene-card__border-corner top-left"></div>
          <div className="scene-card__border-corner top-right"></div>
          <div className="scene-card__border-corner bottom-left"></div>
          <div className="scene-card__border-corner bottom-right"></div>
        </div>

        <div className="scene-card__content">
          <h2 className="scene-card__title">{SceneCardTitle}</h2>
          <div className="scene-card__subtitle">{SceneCardSubTitle}</div>
          <div className="scene-card__deco-text">STORYBOARD ARTIST</div>
        </div>
      </div>
    </div>
  );
};

export default SceneCard;
