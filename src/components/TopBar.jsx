import { Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './TopBar.css';

const TopBar = () => {
  const { userData } = useAuth();
  const streak = userData?.streak || 0;

  return (
    <header className="top-bar">
      <div className="streak-container">
        <Flame size={20} className="glow-gold" />
        <span className="streak-count text-gold">{streak}</span>
      </div>
    </header>
  );
};

export default TopBar;
