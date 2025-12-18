import React, { useState, useCallback } from "react";
import Background from "./components/Background/Background";
import Gate from "./components/Gate/Gate";
import Header from "./components/Header/Header";
import UIFooter from "./components/UIFooter/UIFooter";
import Loader from "./components/Loader/Loader";
import Controls from "./components/Controls/Controls";
import Waypoint from "./components/Waypoint/Waypoint";
import HotspotPopup from "./components/HotspotPopup/HotspotPopup";
import SceneMap from "./components/SceneMap/SceneMap"; 
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";

import "./App.css";

const WAYPOINTS_DATA = [
  {
    title: "The Hall of",
    subtitle: "Zero Limits",
    subtext: "Welcome",
    bgImage: "/hall_welcome.png",
  },
  {
    title: "Origin",
    subtitle: "Stories",
    subtext: "Find your inspiration",
    bgImage: "/hall_welcome.png",
    hotspots: [
      { id: 33, label: "Watch", type: "video-card" },
      { id: 523, label: "Watch", type: "video-card" },
      { id: 322, label: "Watch", type: "video-card" },
    ],
    SceneCardInfo: [
      {
        SceneCardTitle: "Hannah Beachler",
        SceneCardSubTitle: "Production designer",
        bannerSrc: "/girl_1.png",
        videoSrc: "/scene_1_video_1.mp4",
      },
      {
        SceneCardTitle: "Jasmine Alexia",
        SceneCardSubTitle: "Storyboard artist",
        bannerSrc: "/girl_2.png",
        videoSrc: "/scene_1_video_2.mp4",
      },
      {
        SceneCardTitle: "Alicia Diaz",
        SceneCardSubTitle: "Sculptor",
        bannerSrc: "/girl_3.png",
        videoSrc: "/scene_1_video_3.mp4",
      },
    ],
  },
  {
    title: "Inspiration",
    subtitle: "Garden",
    subtext: "Where Ingenuity Overflows",
    bgImage: "/assets/bg-4.jpg",
    hotspots: [
      { id: 73, label: "Read", type: "text" },
      { id: 923, label: "Read", type: "text" },
      { id: 122, label: "Read", type: "text" },
    ],
    SceneCardInfo: [
      {
        bannerSrc: "/DORA_MILAJE.png",
        SceneCardTitle:
          "“I am loyal to that throne, no matter who sits on it.”",
        SceneCardSubTitle: "DORA MILAJE",
        mainText:
          "Much can be gleaned from these elite warriors who provide protection and intel to protect the crown and country. Though known for being physically skilled in battle, their minds are also among their greatest weapons–overcoming and embracing adversity and solving problems as quickly as they arise. Do the Dora's gifts reflect yours? ",
      },
      {
        bannerSrc: "/SHURI.png",
        SceneCardTitle:
          "“I am loyal to that throne, no matter who sits on it.”",
        SceneCardSubTitle: "SHURI",
        mainText:
          "Both a problem solver and maker by nature, Shuri is a visionary, illuminator, decoder, explorer and avant-garde. She’s unapologetically bold in her role as a leader across the board– as a master engineer, designer, tech inventor, mathematician, and scientist. Her innovations are of incredible importance to her community. Perhaps when you look at Shuri, you see glimpses of yourself there as well.",
      },
      {
        bannerSrc: "/MBAKU.png",
        SceneCardTitle: "“Witness the strength of the Jabari… first-hand!”",
        SceneCardSubTitle: "M’BAKU",
        mainText:
          "Behold the gifts of a great leader: determination, courage, and passion. M’Baku’s superhuman physical agility and strength are particularly impressive when combined with his superior mental agility—strategic, analytical, patient, and tenacious when met with obstacles. Do you think these characteristics would serve you well?",
      },
    ],
  },
  {
    title: "Sprite",
    subtitle: "Zero Sugar®",
    subtext: "Open your infinite potential",
    bgImage: "/assets/bg-5.jpg",
    hotspots: [{ id: 40, label: "Watch", type: "video-full" }],
    SceneCardInfo: [
      {
        SceneCardTitle: "Infinite Taste",
        SceneCardSubTitle: "Campaign Lead",
        bannerSrc: "/assets/banners/sprite_campaign.jpg",
        videoSrc: "/SingleVideo.mp4",
      },
    ],
  },
  {
    title: "The",
    subtitle: "Library",
    subtext: "More help finding your gift",
    bgImage: "/assets/bg-6.jpg",
    hotspots: [
      { id: 344, label: "Watch", type: "video-card" },
      { id: 5555, label: "Watch", type: "video-card" },
      { id: 636, label: "Watch", type: "video-card" },
    ],
    SceneCardInfo: [
      {
        SceneCardTitle: "Hannah Beachler",
        SceneCardSubTitle: "Production designer",
        bannerSrc: "/girl_1.png",
        videoSrc: "/scene_1_video_1.mp4",
      },
      {
        SceneCardTitle: "Jasmine Alexia",
        SceneCardSubTitle: "Storyboard artist",
        bannerSrc: "/girl_2.png",
        videoSrc: "/scene_1_video_2.mp4",
      },
      {
        SceneCardTitle: "Alicia Diaz",
        SceneCardSubTitle: "Sculptor",
        bannerSrc: "/girl_3.png",
        videoSrc: "/scene_1_video_3.mp4",
      },
    ],
  },
  {
    title: "Find your",
    subtitle: "Gift",
    subtext: "Quiz Experience",
    bgImage: "/find_your_gift.png",
    hotspots: [{ id: 41, label: "Take the quiz", type: "quiz-card" }],
    SceneCardInfo: [
      {
        SceneCardTitle: "Your Path",
        SceneCardSubTitle: "Guidance System",
        bannerSrc: "/find_your_gift.png",
      },
    ],
    quiz: [
      {
        question: "Select a Movie Genre",
        answers: ["Documentary", "Comedy"],
      },
      {
        question: "You'd be more inspired as a",
        answers: ["Content creator", "Programmer"],
      },
      {
        question: "You'd be in your element as a singer's",
        answers: ["Booking agent", "Financial advisor"],
      },
      {
        question: "Which topic energizes you most",
        answers: ["Sustainable Fashion Design", "Financial Literacy"],
      },
      {
        question: "Would You Rather:",
        answers: ["Gather Data", "Interpret Data"],
      },
    ],
  },
];

function App() {
  const [gameState, setGameState] = useState("loading");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeCardData, setActiveCardData] = useState(null);
  const [currentWaypointIndex, setCurrentWaypointIndex] = useState(0);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const closeCard = () => {
    setActiveCardData(null);
  };

  const handleLoadComplete = useCallback(() => {
    setGameState("gate");
  }, []);

  const handleEnterExperience = () => {
    setGameState("inside");
  };

  const handlePrev = () => {
    setCurrentWaypointIndex((prev) =>
      prev === 0 ? WAYPOINTS_DATA.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentWaypointIndex((prev) =>
      prev === WAYPOINTS_DATA.length - 1 ? 0 : prev + 1
    );
  };

  const handleJumpToScene = (index) => {
    setIsMapOpen(false);
    
    setActiveCardData(null);

    if (index === currentWaypointIndex) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentWaypointIndex(index);
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }, 600);
  };

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    setMousePos({ x, y });
  };

  const handleHotspotClick = (hotspotData) => {
    const currentWaypoint = WAYPOINTS_DATA[currentWaypointIndex];
    const hotspotIndex = currentWaypoint.hotspots?.findIndex((h) => h.id === hotspotData.id);

    let sceneInfo = {};
    if (currentWaypoint.SceneCardInfo && hotspotIndex >= 0 && currentWaypoint.SceneCardInfo[hotspotIndex]) {
      sceneInfo = currentWaypoint.SceneCardInfo[hotspotIndex];
    } else if (currentWaypoint.SceneCardInfo?.[0]) {
      sceneInfo = currentWaypoint.SceneCardInfo[0];
    }

    const fullData = {
      ...hotspotData,
      ...sceneInfo,
      quiz: currentWaypoint.quiz,
    };
    setActiveCardData(fullData);
  };

  const activeData = {
    ...WAYPOINTS_DATA[currentWaypointIndex],
    currentIndex: currentWaypointIndex + 1,
    total: WAYPOINTS_DATA.length,
  };

  const showUI = gameState !== "loading";
  const showHeader = gameState === "inside";
  const showGate = gameState !== "inside";
  const showInsideContent = gameState === "inside";

  return (
    <main onMouseMove={handleMouseMove}>
      <Loader onLoaded={handleLoadComplete} />
      <Background />

      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className="scene-transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              top: 0, left: 0, width: "100%", height: "100%",
              backgroundColor: "#08110A",
              zIndex: 10000,
              display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column"
            }}
          >
             <h2 style={{ color: "#66FCF1", fontSize: "2rem", letterSpacing: "4px", fontFamily: "Orbitron, sans-serif", textAlign: "center" }}>
               WARPING TO SECTOR 0{currentWaypointIndex + 1}...
             </h2>
             <div style={{ width: "200px", height: "2px", background: "#66FCF1", marginTop: "20px", boxShadow: "0 0 10px #66FCF1" }} />
          </motion.div>
        )}
      </AnimatePresence>

      {showGate && <Gate onEnter={handleEnterExperience} />}

      <div className="visible">
        <div
          style={{
            opacity: showHeader ? 1 : 0,
            transition: "opacity 1s ease",
            pointerEvents: showHeader ? "auto" : "none",
            position: "relative",
            zIndex: 100 
          }}
        >
          <Header onMenuClick={() => setIsMapOpen(true)} />
        </div>

        {showInsideContent && !isTransitioning && (
          <div
            className="parallax-layer scene-transition-wrapper"
            style={{ transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)` }}
          >
            <Waypoint data={activeData} onHotspotClick={handleHotspotClick} />
          </div>
        )}

        {showInsideContent && <Controls onPrev={handlePrev} onNext={handleNext} />}
        <UIFooter visible={showUI} />

        <AnimatePresence>
          {activeCardData && <HotspotPopup key="popup" data={activeCardData} onClose={closeCard} />}
        </AnimatePresence>

        <SceneMap
          isOpen={isMapOpen}
          onClose={() => setIsMapOpen(false)}
          onSelectScene={handleJumpToScene}
          currentSceneIndex={currentWaypointIndex}
          waypoints={WAYPOINTS_DATA}
        />
      </div>
    </main>
  );
}

export default App;