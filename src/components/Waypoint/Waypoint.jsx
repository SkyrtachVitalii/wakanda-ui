import React, { useMemo } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

import CrossSymbol from "./../CrossSymbol/CrossSymbol";
import SceneCard from "../SceneCard/SceneCard";
import TextCard from "../CardTypes/TextCard";
import SingleVideo from "../CardTypes/SingleVideo";
import QuizCard from "../CardTypes/QuizCard";

import "./Waypoint.css";

const Waypoint = ({ data, onHotspotClick }) => {
  const positionedHotspots = useMemo(() => {
    const hotspots = data?.hotspots || [];
    const count = hotspots.length;
    if (count === 0) return [];

    return hotspots.map((hotspot, index) => {
      let x, y;
      if (count === 1) {
        x = 50;
        y = 50;
      } else {
        const step = 100 / (count + 1);
        x = step * (index + 1);
        y = 50;
      }
      return { ...hotspot, x, y };
    });
  }, [data?.hotspots]);

  if (!data) return null;
  const { title, subtitle, subtext, bgImage, SceneCardInfo } = data;

  const hasHotspots = positionedHotspots.length > 0;

  const hotspotContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const markerVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0,
      filter: "blur(10px)" 
    },
    visible: { 
      opacity: 1, 
      scale: 1, 
      filter: "blur(0px)",
      transition: { 
        delay: 1.0,
        duration: 0.8, 
        ease: "easeOut" 
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0,
      filter: "blur(20px)",
      transition: { duration: 0.3, ease: "anticipate" } 
    }
  };

  const sceneCardVariants = {
    hidden: {
      opacity: 0,
      scale: 0.6,
      rotateX: 20,
      x: "-50%",
      y: "-30%",
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 5,
      x: "-50%",
      y: "-50%",
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 },
    },
    exit: {
      opacity: 0,
      scale: 0.4,
      rotateX: -30,
      x: "-50%",
      y: "-150%",
      filter: "blur(20px)",
      transition: { duration: 0.5 },
    },
  };

  const textCardVariants = {
    hidden: {
      opacity: 0,
      scale: 0,
      rotate: -90,
      x: "-50%",
      y: "-30%",
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      x: "-50%",
      y: "-50%",
      transition: { type: "spring", stiffness: 100, damping: 10, delay: 0.2 },
    },
    exit: {
      opacity: 0,
      scale: 0,
      rotate: 90,
      x: "-50%",
      y: "-30%",
      transition: { duration: 0.4 },
    },
  };

  const videoFullVariants = {
    hidden: {
      opacity: 0,
      width: "0%",
      x: "-50%",
      y: "-50%",
    },
    visible: {
      opacity: 1,
      width: "auto",
      x: "-50%",
      y: "-50%",
      transition: { duration: 0.7, ease: "circOut", delay: 0.1 },
    },
    exit: {
      opacity: 0,
      x: "-100%",
      y: "-50%",
      transition: { duration: 0.4 },
    },
  };

  const quizCardVariants = {
    hidden: {
      opacity: 0,
      rotateY: 90,
      x: "-50%",
      y: "-50%",
    },
    visible: {
      opacity: 1,
      rotateY: 0,
      x: "-50%",
      y: "-50%",
      transition: { duration: 0.6, ease: "backOut", delay: 0.2 },
    },
    exit: {
      opacity: 0,
      rotateY: -90,
      x: "-50%",
      y: "-50%",
      transition: { duration: 0.4 },
    },
  };

  const getVariantsByType = (type) => {
    switch (type) {
      case "text": return textCardVariants;
      case "video-full": return videoFullVariants;
      case "quiz-card": return quizCardVariants;
      case "video-card": default: return sceneCardVariants;
    }
  };

  const renderCardContent = (type, info, bgImage) => {
    if (!info) return null;
    switch (type) {
      case "text": return <TextCard src={info.bannerSrc || bgImage} />;
      case "video-full": return <SingleVideo src={info.videoSrc} />;
      case "quiz-card": return <QuizCard src={info.bannerSrc || bgImage} />;
      case "video-card": default: return <SceneCard info={info} bgImage={bgImage} />;
    }
  };

  const spatialBgVariants = {
    hidden: { opacity: 0, scale: 1.1, rotateX: 10, y: 50 },
    visible: {
      opacity: 1,
      scale: 1.25,
      rotateX: 0,
      y: 0,
      transition: { duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" },
    },
    exit: {
      opacity: 0,
      scale: 1.4,
      filter: "blur(10px)",
      transition: { duration: 0.8 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 100, x: "-50%", filter: "blur(10px)" },
    visible: {
      opacity: 1,
      x: "-50%",
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.3 },
    },
    exit: {
      opacity: 0,
      x: "-50%",
      y: -50,
      scale: 0.9,
      filter: "blur(10px)",
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  return (
    <div className="waypoint-layer">
      {hasHotspots ? (
        <div className="ui__hotspots">
          <AnimatePresence mode="popLayout">
            {positionedHotspots.map((hotspot, index) => {
              const cardInfo = SceneCardInfo && SceneCardInfo[index] ? SceneCardInfo[index] : {};
              const uniqueKey = `${title}-${hotspot.id}`;
              const cardType = hotspot.type || "video-card";
              const selectedVariants = getVariantsByType(cardType);

              const combinedData = { ...hotspot, ...cardInfo };

              return (
                <motion.div
                  key={uniqueKey}
                  className="hotspot ui__hotspots__hotspot"
                  style={{
                    position: "absolute",
                    top: `${hotspot.y}%`,
                    left: `${hotspot.x}%`,
                    pointerEvents: "none",
                  }}
                  variants={hotspotContainerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {cardInfo && (
                    <motion.div
                      className="scene-card-wrapper"
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        zIndex: 0,
                        transformStyle: "preserve-3d",
                        perspective: "1200px",
                      }}
                      variants={selectedVariants}
                    >
                      {renderCardContent(cardType, cardInfo, bgImage)}
                    </motion.div>
                  )}

                  <motion.div
                    className="marker-wrapper"
                    style={{ pointerEvents: "auto", cursor: "pointer" }}
                    variants={markerVariants}
                    onClick={() => onHotspotClick && onHotspotClick(combinedData)}
                  >
                    <div className="marker">
                      <div className="marker__point">
                        <div className="marker__point__layer marker__point__layer-2">
                          <HexagonSvg color="#66FCF1" />
                        </div>
                        <div className="marker__point__layer">
                          <HexagonSvg color="#fff" />
                        </div>
                      </div>
                      <div className="marker__line"></div>
                      <div className="marker__label">
                        <div className="marker__label__layer marker__label__layer-1">
                          <LabelGraphic />
                        </div>
                        <div className="marker__label__layer">
                          <LabelGraphic />
                        </div>
                        <div className="marker__label__inner">
                          <div className="marker__label__text">
                            {hotspot.label}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div
          className="waypoint__spatial-container"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            overflow: "hidden",
            zIndex: -1,
            perspective: "1000px",
          }}
        >
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`bg-${title}`}
              className="waypoint__spatial-image"
              style={{
                width: "100%",
                height: "100%",
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                transformOrigin: "center bottom",
              }}
              variants={spatialBgVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        <motion.div
          key={title}
          className="waypoint__title"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="waypoint__title__main">
            <div className="waypoint__title__main__bg"></div>
            <span className="waypoint__title__main__elements">
              <span className="waypoint__title__main__element">
                <DiamondSvg />
              </span>
              <span className="waypoint__title__main__element">
                <DiamondSvg />
              </span>
            </span>
            <div className="waypoint__title__main__text">
              <h3>
                <span>{title}</span>
                <span>{subtitle}</span>
              </h3>
            </div>
          </div>
          <div className="waypoint__title__sub">{subtext}</div>
          <CrossSymbol />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const HexagonSvg = ({ color }) => (
  <svg width="36" height="42" viewBox="0 0 36 42" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 0.5L35.5 10.75V31.25L18 41.5L0.5 31.25V10.75L18 0.5Z" stroke={color} strokeOpacity={color === "#fff" ? "1" : "0.6"} />
    <path d="M18 5L31 12.5V29.5L18 37L5 29.5V12.5L18 5Z" fill={color} fillOpacity="0.2" />
    <rect x="16" y="19" width="4" height="4" fill={color} />
  </svg>
);
const LabelGraphic = () => (
  <svg width="147" height="67" viewBox="0 0 147 67" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M73.5 0.5L146.5 33.5L73.5 66.5L0.5 33.5L73.5 0.5Z" stroke="#66FCF1" strokeOpacity="0.8" fill="rgba(0,0,0,0.4)" vectorEffect="non-scaling-stroke" />
  </svg>
);
const DiamondSvg = () => (
  <svg width="5" height="6" viewBox="0 0 5 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 5L0.5 3L2.5 1L4.5 3L2.5 5Z" stroke="#66FCF1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Waypoint;