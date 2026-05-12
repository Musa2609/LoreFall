import { useState } from 'react';
import { Crown, Gift } from 'lucide-react';
import './Leaderboard.css';

const leaderboardData = [
  { id: 1, name: 'Alexander', xp: 24500, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop' },
  { id: 2, name: 'Cleopatra', xp: 23100, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop' },
  { id: 3, name: 'Leonidas', xp: 21800, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop' },
  { id: 4, name: 'Boudica', xp: 19400, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop' },
  { id: 5, name: 'You', xp: 14250, avatar: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?q=80&w=100&auto=format&fit=crop', isYou: true },
];

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('global');

  return (
    <div className="page-transition leaderboard-page">
      <div className="leaderboard-header">
        <h1 className="cinematic-text">Rankings</h1>
        <div className="timer-badge">Ends in 2d 14h</div>
      </div>

      <div className="tabs-container">
        <button 
          className={`tab ${activeTab === 'global' ? 'active' : ''}`}
          onClick={() => setActiveTab('global')}
        >Global</button>
        <button 
          className={`tab ${activeTab === 'friends' ? 'active' : ''}`}
          onClick={() => setActiveTab('friends')}
        >Friends</button>
      </div>

      <div className="rankings-list">
        {leaderboardData.map((user, index) => (
          <div key={user.id} className={`ranking-card card ${user.isYou ? 'is-you' : ''}`}>
            <div className="rank-number">{index + 1}</div>
            <img src={user.avatar} alt={user.name} className="ranking-avatar" />
            <div className="ranking-info">
              <div className="ranking-name font-bold flex-center justify-start gap-2">
                {user.name}
                {index === 0 && <Crown size={16} className="text-gold" />}
              </div>
              <div className="ranking-xp text-muted">{user.xp.toLocaleString()} XP</div>
            </div>
          </div>
        ))}
      </div>

      <div className="reward-chest card flex-center flex-column">
        <Gift size={40} className="glow-gold mb-2" />
        <h3 className="cinematic-text text-gold">Weekly Reward</h3>
        <p className="text-muted text-sm mt-1 text-center">Top 3 players receive the Conqueror's Chest</p>
      </div>
    </div>
  );
};

export default Leaderboard;
