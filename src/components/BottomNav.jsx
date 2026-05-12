import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Map, Trophy, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const location = useLocation();
  const path = location.pathname;

  const navItems = [
    { path: '/', icon: <Home size={24} />, label: 'Home' },
    { path: '/story', icon: <BookOpen size={24} />, label: 'Story' },
    { path: '/skill-tree', icon: <Map size={24} />, label: 'Journey' },
    { path: '/leaderboard', icon: <Trophy size={24} />, label: 'Ranks' },
    { path: '/profile', icon: <User size={24} />, label: 'Profile' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = path === item.path;
        return (
          <Link to={item.path} key={item.label} className={`nav-item ${isActive ? 'active' : ''}`}>
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
