import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import './Quiz.css';

const Quiz = ({ data }) => {
  const [step, setStep] = useState('start');
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const questions = data.quiz || [];

  const handleStart = () => setStep('question');

  const handleAnswer = (answerText) => {
    const newAnswers = [...answers, answerText];
    setAnswers(newAnswers);
    
    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      setStep('result');
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, rotateX: 90 },
    visible: { opacity: 1, rotateX: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, rotateX: -90, transition: { duration: 0.4 } }
  };

  if (!data) return null;

  return (
    <div className="quiz-container">
      <AnimatePresence mode="wait">
        
        {step === 'start' && (
          <motion.div 
            key="start"
            className="quiz-card-main"
            variants={cardVariants}
            initial="hidden" animate="visible" exit="exit"
          >
            <div className="quiz-card__image">
               <img src={data.bannerSrc} alt="Quiz Start" />
               <div className="quiz-overlay"></div>
            </div>
            <div className="quiz-card__content">
               <h2>{data.SceneCardTitle}</h2>
               <h3>{data.SceneCardSubTitle}</h3>
               <button className="quiz-btn-primary" onClick={handleStart}>
                 INITIALIZE SEQUENCE
               </button>
            </div>
          </motion.div>
        )}

        {step === 'question' && questions.length > 0 && (
           <motion.div 
             key={`q-${qIndex}`}
             className="quiz-question-screen"
             variants={cardVariants}
             initial="hidden" animate="visible" exit="exit"
           >
             <div className="quiz-header">
               <span>QUERY {qIndex + 1} / {questions.length}</span>
             </div>
             
             <h2 className="quiz-question-text">
                {questions[qIndex].question}
             </h2>
             
             <div className="quiz-options">
               {questions[qIndex].answers.map((ans, i) => (
                 <div key={i} className="quiz-option-card" onClick={() => handleAnswer(ans)}>
                    <div className="option-deco"></div>
                    <span>{ans}</span>
                 </div>
               ))}
             </div>
           </motion.div>
        )}

        {step === 'result' && (
           <motion.div 
             key="result"
             className="quiz-card-main result"
             variants={cardVariants}
             initial="hidden" animate="visible" exit="exit"
           >
             <div className="quiz-result-content">
                <h2>ANALYSIS COMPLETE</h2>
                <div className="result-divider"></div>
                <p>Based on your responses, your aptitude aligns with:</p>
                <div className="result-type">VANGUARD</div>
                <p className="result-sub">Keep exploring to unlock your true potential.</p>
             </div>
           </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};

export default Quiz;