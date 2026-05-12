import TopBar from '../components/TopBar';
import { Play, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { userData } = useAuth();
  const level = userData?.level || 1;
  const xp = userData?.xp || 0;

  return (
    <div className="page-transition home-page">
      <TopBar />
      
      <div className="home-header">
        <h1 className="cinematic-text">LoreFall</h1>
        <p className="subtitle">Your daily history awaits</p>
      </div>

      <div className="xp-section">
        <div className="flex-between">
          <div className="level-badge flex-center text-gold">{level}</div>
          <span className="level-text text-muted">Level</span>
          <div className="xp-text">
            <span className="text-gold font-bold">{xp.toLocaleString()}</span>
            <span className="text-muted"> / 3,000 XP</span>
          </div>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill glow-bg" style={{ width: '80%' }}></div>
        </div>
      </div>

      <div className="card journey-card">
        <div className="journey-content">
          <Link to="/story" className="play-btn">
            <Play size={24} fill="var(--gold-primary)" color="var(--gold-primary)" />
          </Link>
          <div className="journey-text">
            <h2 className="cinematic-text">Continue Journey</h2>
            <p className="text-muted">The Fall of Rome - Chapter 3</p>
            <div className="journey-progress-container">
              <div className="journey-progress-bg">
                <div className="journey-progress-fill" style={{ width: '65%' }}></div>
              </div>
              <span className="progress-text">65%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="daily-challenge-section">
        <div className="flex-between mb-3">
          <h2 className="cinematic-text section-title">Daily Challenge</h2>
          <span className="text-muted text-sm">12h 34m left</span>
        </div>
        
        <div className="card challenge-card">
          <div className="challenge-icon flex-center">
            <Zap size={24} className="text-gold" />
          </div>
          <div className="challenge-info">
            <h3>Roman Emperors Quiz</h3>
            <p className="text-muted">10 questions <span className="text-gold">| +500 XP</span></p>
          </div>
          <Link to="/quiz" className="btn-primary btn-small" style={{ textDecoration: 'none' }}>Play</Link>
        </div>
      </div>

    </div>
  );
};

export default Home;
