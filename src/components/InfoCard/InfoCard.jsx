import './InfoCard.css';

const InfoCard = ({ data, onClose }) => {
  if (!data) return null;

  const { type, content } = data;

  const renderContent = () => {
    switch (type) {
      case 'video':
        return (
          <div className="card-type-video">
            <iframe 
              src={content.src} 
              title="Video Content" 
              allow="autoplay; encrypted-media" 
              allowFullScreen 
            />
            <p style={{marginTop: '15px', opacity: 0.8}}>{content.caption}</p>
          </div>
        );

      case 'text-image':
        return (
          <div className="card-type-text">
            {content.img && (
              <img 
                src={content.img} 
                alt="Content" 
                style={{width: '100%', marginBottom: '20px', borderRadius: '4px'}} 
              />
            )}
            <h2 className="info-card__headline">{content.headline}</h2>
            <p style={{lineHeight: '1.6'}}>{content.body}</p>
          </div>
        );

      case 'quiz':
        return (
          <div className="card-type-quiz">
            <h2 className="info-card__headline">Assessment</h2>
            <h3 style={{marginBottom: '20px'}}>{content.question}</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
              {content.options.map((opt, i) => (
                <button 
                   key={i} 
                   style={{
                     padding: '15px', 
                     background: 'rgba(102, 252, 241, 0.1)', 
                     border: '1px solid #66FCF1', 
                     color: '#fff',
                     cursor: 'pointer'
                   }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return <div>Unknown data type</div>;
    }
  };

  return (
    <div className="info-card-overlay" onClick={onClose}>
      <div className="info-card" onClick={(e) => e.stopPropagation()}>
        <button className="info-card__close" onClick={onClose}>×</button>
        <div className="info-card__content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default InfoCard;