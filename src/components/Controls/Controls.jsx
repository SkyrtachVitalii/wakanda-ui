import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import CrossSymbol from "./../CrossSymbol/CrossSymbol";
import "./Controls.css";

const Controls = ({ onPrev, onNext }) => {
  const cursorRef = useRef(null);

  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);

  const scrollAccumulator = useRef(0);
  const scrollResetTimer = useRef(null);

  const SCROLL_THRESHOLD = 3;

  const triggerPulse = (elementRef) => {
    if (!elementRef.current) return;

    gsap.killTweensOf(elementRef.current);

    const tl = gsap.timeline();
    tl.to(elementRef.current, {
      scale: 1.3,
      opacity: 0.7,
      duration: 0.08,
      ease: "power1.out",
    }).to(elementRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.1,
      ease: "elastic.out(1, 0.5)",
    });
  };

  useEffect(() => {
    const handleWheel = (e) => {
      if (scrollResetTimer.current) {
        clearTimeout(scrollResetTimer.current);
      }

      const direction = e.deltaY > 0 ? 1 : -1;

      if (
        (scrollAccumulator.current > 0 && direction < 0) ||
        (scrollAccumulator.current < 0 && direction > 0)
      ) {
        scrollAccumulator.current = 0;
      }

      scrollAccumulator.current += direction;

      if (Math.abs(scrollAccumulator.current) >= SCROLL_THRESHOLD) {
        if (scrollAccumulator.current > 0) {
          onNext();
          triggerPulse(nextBtnRef);
        } else {
          onPrev();
          triggerPulse(prevBtnRef);
        }

        scrollAccumulator.current = 0;
      }

      scrollResetTimer.current = setTimeout(() => {
        scrollAccumulator.current = 0;
      }, 500);
    };

    window.addEventListener("wheel", handleWheel);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (scrollResetTimer.current) clearTimeout(scrollResetTimer.current);
    };
  }, [onNext, onPrev]);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const handleHoverCheck = (e) => {
      const interactiveElement = e.target.closest(
        "a, button, .menu-icon, .ui__control, .hotspot, .nav-item"
      );

      if (interactiveElement) {
        gsap.to(cursorRef.current, {
          opacity: 0,
          scale: 0.5,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(cursorRef.current, {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHoverCheck);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHoverCheck);
    };
  }, []);

  return (
    <div className="ui__controls">
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <filter id="icon-ds_blur_sm" x="-10" y="-10" width="55" height="67">
            <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
          </filter>
          <filter id="icon-ds_blur_md" x="-10" y="-10" width="55" height="67">
            <feGaussianBlur stdDeviation="3.75"></feGaussianBlur>
          </filter>
        </defs>
      </svg>

      <div className="ui__control__scroll-cta">
        <div
          ref={cursorRef}
          className="ui__control__scroll-cta__cursor is-active"
          style={{ transform: "translate(-100px, -100px)" }}
        >
          <div className="ui__control__scroll-cta__cursor__inner">
            <svg
              className="icon-mouse ui__control__scroll-cta__cursor__icon"
              width="24"
              height="31"
              viewBox="0 0 24 31"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g fill="none" stroke="#66FCF1">
                <path d="m12.2 24.7c-1.6 0-3.2-.7-4.4-2s-1.8-3-1.8-4.8v-5.4c0-1.8.7-3.5 1.8-4.8s2.7-2 4.4-2 3.2.7 4.4 2 1.8 3 1.8 4.8v5.4c0 .9-.2 1.8-.5 2.6s-.8 1.6-1.3 2.2c-.6.6-1.3 1.1-2 1.5-.8.3-1.6.5-2.4.5z"></path>
              </g>
              <path
                className="icon-mouse-scroll-1"
                d="M12.2,6v10V6z"
                stroke="#fff"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray=".1 40"
              ></path>
              <path
                className="icon-mouse-scroll-2"
                d="M12.2,6v10V6z"
                stroke="#fff"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray=".1 40"
                strokeDashoffset="-5"
              ></path>
            </svg>
          </div>
        </div>
      </div>

      <div
        ref={prevBtnRef}
        className="ui__control -prev is-active ui__control__item"
        onClick={() => {
          onPrev();
          triggerPulse(prevBtnRef);
        }}
      >
        <div className="ui__control__icon">
          <PolygonGraphic />
        </div>
        <CrossSymbol rotating={90} />
        <div className="ui__control__text">prev</div>
      </div>

      <div
        ref={nextBtnRef}
        className="ui__control -next is-active ui__control__item"
        onClick={() => {
          onNext();
          triggerPulse(nextBtnRef);
        }}
      >
        <div className="ui__control__icon">
          <PolygonGraphic />
        </div>
        <CrossSymbol rotating={-90} />
        <div className="ui__control__text">next</div>
      </div>
    </div>
  );
};

const PolygonGraphic = () => (
  <div className="ui__control__polygon">
    <div className="ui__control__polygon__layer-1">
      <svg viewBox="0 0 218 218" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M107.278 216.745L34.0301 186.405C32.9275 185.949 32.0515 185.072 31.5947 183.97L1.2545 110.722C0.797769 109.619 0.79777 108.381 1.2545 107.278L31.5947 34.0301C32.0515 32.9275 32.9275 32.0515 34.0301 31.5947L107.278 1.25451C108.381 0.797781 109.619 0.797781 110.722 1.25451L183.97 31.5948C185.073 32.0515 185.949 32.9275 186.405 34.0301L216.746 107.278C217.202 108.381 217.202 109.619 216.746 110.722L186.405 183.97C185.949 185.073 185.073 185.949 183.97 186.405L110.722 216.745C109.619 217.202 108.381 217.202 107.278 216.745Z"
          stroke="white"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        ></path>
      </svg>
    </div>
    <div className="ui__control__polygon__layer-2">
      <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M29.9134 52.2074C28.6883 52.7149 27.3117 52.7149 26.0866 52.2074L12.2357 46.4702C11.0106 45.9628 10.0372 44.9894 9.52976 43.7642L3.79256 29.9134C3.28509 28.6883 3.28509 27.3117 3.79256 26.0866L9.52977 12.2357C10.0372 11.0106 11.0106 10.0372 12.2357 9.52977L26.0866 3.79257C27.3117 3.2851 28.6883 3.2851 29.9134 3.79257L43.7643 9.52977C44.9894 10.0372 45.9628 11.0106 46.4702 12.2358L52.2074 26.0866C52.7149 27.3117 52.7149 28.6883 52.2074 29.9134L46.4702 43.7643C45.9628 44.9894 44.9894 45.9628 43.7643 46.4702L29.9134 52.2074Z"
          fill="#08110A"
          fillOpacity="0.6"
        ></path>
        <path
          d="M29.7216 54.7455L45.6938 48.1296C46.7964 47.6729 47.6724 46.7969 48.1291 45.6942L54.745 29.7221C55.2017 28.6194 55.2017 27.3805 54.745 26.2779L48.1291 10.3058C47.6724 9.20314 46.7964 8.32711 45.6937 7.87038L29.7216 1.2545C28.619 0.79778 27.3801 0.797781 26.2774 1.2545L10.3053 7.87039C9.20265 8.32711 8.32662 9.20314 7.86989 10.3058L1.25401 26.2779C0.797288 27.3806 0.79729 28.6195 1.25401 29.7221L7.8699 45.6942C8.32662 46.7969 9.20265 47.6729 10.3053 48.1296L26.2774 54.7455C27.3801 55.2022 28.619 55.2022 29.7216 54.7455Z"
          stroke="#66FCF1"
          strokeOpacity="0.2"
          strokeLinejoin="round"
        ></path>
      </svg>
    </div>
    <div className="ui__control__polygon__layer-3">
      <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z"
          stroke="#66FCF1"
          strokeLinejoin="round"
        ></path>
      </svg>
    </div>
    <div className="ui__control__polygon__icon">
      <svg
        width="18"
        height="13"
        viewBox="0 0 18 13"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="icon-arrow"
      >
        <path
          d="M5 2.26904C6.32172 3.2154 10.0474 6.27714 9.99954 6.55548C9.82715 7.5575 6.03439 10.2296 5 10.7306"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M11.5008 1.5C13.087 2.62923 17.0002 6.27996 17.0002 6.51812C17.0002 7.15217 12.2416 10.9022 11.0002 11.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M16 6.88464L1 6.88464"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </svg>
    </div>
  </div>
);

export default Controls;
