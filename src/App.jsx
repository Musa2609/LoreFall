import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import Story from './pages/Story'
import Quiz from './pages/Quiz'
import SkillTree from './pages/SkillTree'
import Profile from './pages/Profile'
import Leaderboard from './pages/Leaderboard'
import Login from './pages/Login'
import './App.css'

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" />;
  return children;
};

function App() {
  const { currentUser } = useAuth();

  return (
    <div className="app-container">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/story" element={<ProtectedRoute><Story /></ProtectedRoute>} />
        <Route path="/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
        <Route path="/skill-tree" element={<ProtectedRoute><SkillTree /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
      </Routes>
      {currentUser && <BottomNav />}
    </div>
  )
}

export default App
