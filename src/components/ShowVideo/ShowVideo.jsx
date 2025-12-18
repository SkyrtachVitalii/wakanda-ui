import React, { useRef, useState, useEffect } from 'react';
import './ShowVideo.css';

const ShowVideo = ({ src, poster }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      setDuration(0);
      
      if (videoRef.current) {
        videoRef.current.load();
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [src]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(e => console.error("Play error:", e));
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if(!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration;
    setCurrentTime(current);
    if (dur > 0) {
      setProgress((current / dur) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if(videoRef.current) {
        setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const progressBar = e.target.closest('.show-video__progress-bar');
    if (!progressBar || !videoRef.current) return;
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * videoRef.current.duration;
    videoRef.current.currentTime = newTime;
  };

  const toggleFullscreen = () => {
     if (!containerRef.current) return;
     if (!document.fullscreenElement) {
       containerRef.current.requestFullscreen().catch(err => {
         console.error(`Fullscreen error: ${err.message}`);
       });
     } else {
       document.exitFullscreen();
     }
  };

  const formatTime = (time) => {
    if(isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (!src) return <div className="show-video error">NO VIDEO SOURCE FOUND</div>;

  return (
    <div className="show-video" ref={containerRef}>
      <div className="show-video__frame">
        <video
          key={src} 
          ref={videoRef}
          src={src}
          poster={poster}
          className="show-video__element"
          onClick={togglePlay}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          playsInline
        />
        
        <div className="show-video__controls">
          <button className="show-video__play-btn" onClick={togglePlay}>
            {isPlaying ? (
              <div className="icon-pause"><span></span><span></span></div>
            ) : (
               <div className="icon-play"></div>
            )}
          </button>

          <div className="show-video__info">
            <span className="show-video__time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <div className="show-video__progress-bar" onClick={handleSeek}>
              <div className="show-video__progress-bg"></div>
              <div className="show-video__progress-fill" style={{ width: `${progress}%` }}></div>
              <div className="show-video__progress-thumb" style={{ left: `${progress}%` }}></div>
            </div>
          </div>

          <button className="show-video__fullscreen-btn" onClick={toggleFullscreen}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#66FCF1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
             </svg>
          </button>
        </div>

        <div className="show-video__deco-corner top-left"></div>
        <div className="show-video__deco-corner top-right"></div>
        <div className="show-video__deco-corner bottom-left"></div>
        <div className="show-video__deco-corner bottom-right"></div>
      </div>
    </div>
  );
};

export default ShowVideo;