import './Background.css';

const Background = () => {
  return (
    <div className="bg-video-container">
      <div className="bg-overlay vignette"></div>
      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="bg-video"
      >
        <source src="/Background.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default Background;