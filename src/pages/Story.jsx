import { ChevronLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Story.css';

const Story = () => {
  const navigate = useNavigate();

  const handleChoice = () => {
    navigate('/');
  };

  return (
    <div className="page-transition story-page">
      <div className="story-background"></div>
      
      <div className="story-top-nav">
        <Link to="/" className="back-btn">
          <ChevronLeft size={28} color="#fff" />
        </Link>
        <div className="story-progress-bg">
          <div className="story-progress-fill" style={{ width: '40%' }}></div>
        </div>
      </div>

      <div className="story-content-container">
        <div className="dialogue-box">
          <h3 className="character-name text-gold cinematic-text">Julius Caesar</h3>
          <p className="dialogue-text">
            "You stand beside me as Rome trembles before civil war... The Rubicon lies ahead. What is your counsel, friend?"
          </p>
        </div>

        <div className="choices-container">
          <button className="choice-btn" onClick={handleChoice}>
            <span className="choice-text">Support Caesar</span>
          </button>
          <button className="choice-btn" onClick={handleChoice}>
            <span className="choice-text">Defend the Senate</span>
          </button>
          <button className="choice-btn neutral" onClick={handleChoice}>
            <span className="choice-text">Remain Neutral</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Story;
