import React from 'react';
import './CardTypes.css';

const QuizCard = ({ src }) => {
  return (
    <div className="quiz-card">
      <div className="quiz-card__inner">
        <img src={src} alt="Quiz" className="quiz-card__img" />
        <div className="quiz-card__overlay">
             <span className="quiz-card__icon">?</span>
        </div>
        <div className="quiz-card__border"></div>
      </div>
      <div className="quiz-card__status">READY</div>
    </div>
  );
};

export default QuizCard;