import TopBar from '../components/TopBar';
import { Award, Flame, BookOpen, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import './Profile.css';

const Profile = () => {
  const { userData } = useAuth();
  
  const handleSignOut = () => {
    signOut(auth);
  };

  return (
    <div className="page-transition profile-page">
      <TopBar />
      
      <div className="profile-header flex-center">
        <div className="avatar-container">
          <img src="https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?q=80&w=200&auto=format&fit=crop" alt="Avatar" className="avatar-img" />
          <div className="rank-badge flex-center">
            <Award size={16} color="#000" />
          </div>
        </div>
        <h2 className="cinematic-text mt-3">{userData?.displayName || 'Grand Scholar'}</h2>
        <p className="text-gold font-bold">{userData?.xp?.toLocaleString() || 0} Total XP</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card card">
          <Flame size={24} className="text-gold mb-2" />
          <span className="stat-value">{userData?.streak || 1}</span>
          <span className="stat-label">Day Streak</span>
        </div>
        <div className="stat-card card">
          <BookOpen size={24} className="text-gold mb-2" />
          <span className="stat-value">{userData?.unlockedEras?.length || 2}</span>
          <span className="stat-label">Eras Unlocked</span>
        </div>
      </div>

      <div className="achievements-section mt-4">
        <h3 className="section-title mb-3">Badges</h3>
        <div className="badges-container">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="badge-item flex-center">
              <Award size={30} className="glow-gold" />
            </div>
          ))}
        </div>
      </div>
      
      <button className="btn-primary full-width mt-4" onClick={handleSignOut} style={{ background: 'linear-gradient(135deg, #ef4444, #991b1b)' }}>
        <LogOut size={20} style={{ marginRight: '8px' }} />
        Sign Out
      </button>
    </div>
  );
};

export default Profile;
