import './CardTypes.css';

const TextCard = ({ src }) => {
  return (
    <div className="text-card-diamond">
      <div className="text-card-diamond__inner">
        <img src={src} alt="Article" className="text-card-diamond__img" />
        <div className="text-card-diamond__border"></div>
        <div className="text-card-diamond__glow"></div>
      </div>
    </div>
  );
};

export default TextCard;