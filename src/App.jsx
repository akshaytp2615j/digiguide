import React, { useState, useEffect } from 'react';
import { DATA } from './data/content';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import Home from './pages/Home';
import Levels from './pages/Levels';
import LevelSummary from './pages/LevelSummary';
import GameScreen from './pages/GameScreen';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import Rewards from './pages/Rewards';
import Chat from './pages/Chat';
import Feedback from './pages/Feedback';
import Contact from './pages/Contact';
import Help from './pages/Help';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login'); // default page is login if no token
  const [ageGroup, setAgeGroup] = useState(null);
  const [currentModule, setCurrentModule] = useState(null);

  // Profile Data
  const [score, setScore] = useState(0);
  const [rewards, setRewards] = useState(0);
  const [completedMissions, setCompletedMissions] = useState([]);
  const [displayName, setDisplayName] = useState("SARAH JONSON");

  // AI Data
  const [dailyTip, setDailyTip] = useState("");
  const [loading, setLoading] = useState(true);

  // Sync Profile Data from Backend when token changes
  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      setPage('login');
      return;
    }

    if (token === 'local_mock_token_akshay') {
      const savedUser = {
        _id: "akshay-mock-id-12345",
        username: "akshay",
        displayName: localStorage.getItem('akshay_displayName') || "Akshay",
        ageGroup: "kid",
        score: parseInt(localStorage.getItem('akshay_score') || '0'),
        rewards: parseInt(localStorage.getItem('akshay_rewards') || '0'),
        completedMissions: JSON.parse(localStorage.getItem('akshay_completed') || '[]'),
        token: "local_mock_token_akshay"
      };
      setUser(savedUser);
      setDisplayName(savedUser.displayName);
      setScore(savedUser.score);
      setRewards(savedUser.rewards);
      setCompletedMissions(savedUser.completedMissions);
      setAgeGroup(savedUser.ageGroup);
      setPage('home');
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const d = await res.json();
          setUser(d);
          setDisplayName(d.displayName || d.username);
          setScore(d.score || 0);
          setRewards(d.rewards || 0);
          setCompletedMissions(d.completedMissions || []);
          setAgeGroup(d.ageGroup || 'kid');
          setPage('home');
        } else {
          handleLogout();
        }
      } catch (err) {
        console.error("Backend profile sync failed:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleLogin = (data) => {
    localStorage.setItem('token', data.token);
    setToken(data.token);
    setUser(data);
    setDisplayName(data.displayName || data.username);
    setScore(data.score || 0);
    setRewards(data.rewards || 0);
    setCompletedMissions(data.completedMissions || []);
    setAgeGroup(data.ageGroup || 'kid');
    setPage('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setAgeGroup(null);
    setPage('login');
  };

  const fetchTip = async (group) => {
    try {
      const res = await fetch(`/api/gemini/tip?ageGroup=${group}`);
      if (res.ok) {
        const data = await res.json();
        if (data.tip) setDailyTip(data.tip);
      }
    } catch (err) {
      console.error("Failed to fetch daily tip:", err);
    }
  };

  const completeTask = async (id, earnedPoints = null) => {
    if (!completedMissions.includes(id)) {
      // Calculate points based on difficulty if not provided
      let points = earnedPoints;
      if (!points && content) {
        const mission = content.missions.find(m => m.id === id);
        if (mission) {
          switch (mission.difficulty) {
            case 'Easy': points = 1; break;
            case 'Medium': points = 2; break;
            case 'Hard': points = 3; break;
            default: points = 1;
          }
        } else {
          points = 1;
        }
      }

      const totalPoints = points || 1;
      const newScore = score + totalPoints;
      const newRew = rewards + 1;
      const newComp = [...completedMissions, id];

      setScore(newScore);
      setRewards(newRew);
      setCompletedMissions(newComp);

      if (token && token !== 'local_mock_token_akshay') {
        try {
          await fetch('/api/profile', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ score: newScore, rewards: newRew, completedMissions: newComp })
          });
          console.log("Backend profile sync update successful");
        } catch (err) {
          console.error("Backend profile sync update failed:", err);
        }
      } else if (token === 'local_mock_token_akshay') {
        localStorage.setItem('akshay_score', newScore.toString());
        localStorage.setItem('akshay_rewards', newRew.toString());
        localStorage.setItem('akshay_completed', JSON.stringify(newComp));
      }
    } else {
      console.log(`Mission ${id} already completed. Skipping...`);
    }
  };

  const go = (p, m = null) => {
    setPage(p);
    if (m) setCurrentModule(m);
    if (p === 'levels' && !dailyTip) fetchTip(ageGroup);
  };

  const updateDisplayName = async (newVal) => {
    setDisplayName(newVal);
    if (token && token !== 'local_mock_token_akshay') {
      try {
        await fetch('/api/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ displayName: newVal })
        });
      } catch (err) {
        console.error("Failed to save nickname to backend", err);
      }
    } else if (token === 'local_mock_token_akshay') {
      localStorage.setItem('akshay_displayName', newVal);
    }
  };

  const isKid = ageGroup === 'kid';
  const content = ageGroup ? DATA[ageGroup] : null;

  const renderPage = () => {
    if (loading) {
      return (
        <div className="h-full bg-slate-900 flex flex-col items-center justify-center text-cyan-400 font-bold italic text-3xl animate-pulse uppercase tracking-widest gap-4">
          <i className="fas fa-robot text-5xl animate-bounce"></i>
          <span>Booting DigiGuide...</span>
        </div>
      );
    }

    if (!user) {
      if (page === 'register') {
        return <Register onRegister={handleLogin} onGoToLogin={() => setPage('login')} />;
      }
      return <Login onLogin={handleLogin} onGoToRegister={() => setPage('register')} />;
    }

    switch (page) {
      case 'login':
      case 'home':
        return <Home setAgeGroup={setAgeGroup} onGo={go} />;
      case 'levels':
        return <Levels isKid={isKid} content={content} score={score} dailyTip={dailyTip} completedMissions={completedMissions} onGo={go} />;
      case 'levelSummary':
        return <LevelSummary isKid={isKid} currentModule={currentModule} completedMissions={completedMissions} onGo={go} />;
      case 'levelGame':
        if (!currentModule) return null;
        const game = content.games[currentModule.id];
        return <GameScreen game={game} difficulty={currentModule.difficulty} onBackToMissions={() => go('levels')} onBackToLesson={() => go('levelSummary', currentModule)} onChat={() => go('chat')} onComplete={() => completeTask(currentModule.id)} />;
      case 'profile':
        return <Profile displayName={displayName} score={score} rewards={rewards} onGo={go} logout={handleLogout} token={token} user={user} />;
      case 'editProfile':
        return <EditProfile displayName={displayName} token={token} user={user} onGo={go} setDisplayName={updateDisplayName} />;
      case 'chat':
        return <Chat token={token} user={user} ageGroup={ageGroup} onGo={go} />;
      case 'reward':
        return <Rewards score={score} completedMissions={completedMissions} content={content} onGo={go} />;
      case 'feedback':
        return <Feedback token={token} user={user} onGo={go} />;
      case 'contactUs':
        return <Contact onGo={go} />;
      case 'help':
        return <Help onGo={go} />;
      default:
        return <Home setAgeGroup={setAgeGroup} onGo={go} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="light-theme w-screen h-screen bg-[var(--bg-primary)] overflow-hidden font-sans relative select-none transition-colors duration-300 flex items-center justify-center">
        <div className="h-full w-full border-none shadow-none">
          {renderPage()}
        </div>
      </div>
    </ThemeProvider>
  );
}
