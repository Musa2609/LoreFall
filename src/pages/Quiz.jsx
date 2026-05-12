import { useState } from 'react';
import { Timer, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Quiz.css';

const Quiz = () => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const navigate = useNavigate();

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <div className="page-transition quiz-page">
      <div className="quiz-header flex-between">
        <div className="timer-pill flex-center">
          <Timer size={18} className="text-gold" />
          <span>00:45</span>
        </div>
        <div className="combo-pill flex-center glow-gold">
          <Zap size={18} />
          <span>Combo x3</span>
        </div>
      </div>

      <div className="question-card card">
        <span className="question-number text-gold">Question 4/10</span>
        <h2 className="question-text cinematic-text">Which Roman Emperor built a massive wall across northern Britain?</h2>
      </div>

      <div className="options-container">
        {['Augustus', 'Nero', 'Hadrian', 'Trajan'].map((option, index) => {
          let stateClass = '';
          if (selectedAnswer !== null) {
            if (index === 2) stateClass = 'correct'; // Hadrian is correct
            else if (selectedAnswer === index) stateClass = 'wrong';
          }

          return (
            <button 
              key={index} 
              className={`option-btn ${stateClass} ${selectedAnswer === index ? 'selected' : ''}`}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
            >
              <div className="option-indicator">{String.fromCharCode(65 + index)}</div>
              <span className="option-text">{option}</span>
              {stateClass === 'correct' && <span className="xp-reward">+50 XP</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Quiz;
