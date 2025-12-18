import { useRef } from "react";
import gsap from "gsap";
import "./Gate.css";

const Gate = ({ onEnter }) => {
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const contentRef = useRef(null);
  const containerRef = useRef(null);

  const handleEnter = () => {

    gsap.to(contentRef.current, { opacity: 0, duration: 0.5 });

    gsap.to(leftDoorRef.current, {
      xPercent: -100,
      duration: 2.5,
      ease: "power2.inOut",
    });
    gsap.to(rightDoorRef.current, {
      xPercent: 100,
      duration: 2.5,
      ease: "power2.inOut",
    });


    gsap.to(containerRef.current, {
      scale: 1.5,
      opacity: 0,
      duration: 2,
      delay: 0.5,
      ease: "power1.in",
      onComplete: onEnter,
    });
  };

  return (
    <div ref={containerRef} className="gate-container">

      <div ref={leftDoorRef} className="door-panel door-left">
        <div className="door-overlay"></div>
      </div>

      <div ref={rightDoorRef} className="door-panel door-right">
        <div className="door-overlay"></div>
      </div>

      <div ref={contentRef} className="gate-content">
        <h1 className="gate-title">
          Hall of <br /> Zero Limits
        </h1>

        <button onClick={handleEnter} className="enter-btn">
          Enter
        </button>
      </div>
    </div>
  );
};

export default Gate;
