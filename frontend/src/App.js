import { useEffect, useState } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { getCurrentUser, processSessionId } from './utils/auth';
import { Toaster } from './components/ui/sonner';
import LandingPage from './pages/LandingPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import StudentOnboardingPage from './pages/StudentOnboardingPage';
import StudentDashboard from './pages/StudentDashboard';
import GamePage from './pages/GamePage';
import LeaderboardPage from './pages/LeaderboardPage';
import FamilyTreePage from './pages/FamilyTreePage';
import AITutorPage from './pages/AITutorPage';
import ParentDashboard from './pages/ParentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProfilePage from './pages/ProfilePage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      // Check for session_id in URL fragment
      const hash = window.location.hash;
      if (hash.includes('session_id=')) {
        const sessionId = hash.split('session_id=')[1].split('&')[0];
        try {
          const data = await processSessionId(sessionId);
          setUser(data.user);
          // Clean URL
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (error) {
          console.error('Auth error:', error);
        }
      } else {
        // Check existing session
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Loading SkillGrid...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={user ? (user.role ? <Navigate to="/dashboard" /> : <Navigate to="/onboarding/role" />) : <LandingPage />} />
          <Route path="/onboarding/role" element={user ? <RoleSelectionPage user={user} setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/onboarding/student" element={user ? <StudentOnboardingPage user={user} setUser={setUser} /> : <Navigate to="/" />} />
          <Route
            path="/dashboard"
            element={
              user ? (
                user.role ? (
                  user.role === 'student' ? <StudentDashboard user={user} setUser={setUser} /> :
                  user.role === 'parent' ? <ParentDashboard user={user} setUser={setUser} /> :
                  user.role === 'teacher' ? <TeacherDashboard user={user} setUser={setUser} /> :
                  user.role === 'admin' ? <AdminDashboard user={user} setUser={setUser} /> :
                  <StudentDashboard user={user} setUser={setUser} />
                ) : (
                  <Navigate to="/onboarding/role" />
                )
              ) : (
                <Navigate to="/" />
              )
            }
          />
          <Route path="/game/:subject/:topic/:level" element={user ? <GamePage user={user} /> : <Navigate to="/" />} />
          <Route path="/leaderboard" element={user ? <LeaderboardPage user={user} /> : <Navigate to="/" />} />
          <Route path="/family-tree" element={user ? <FamilyTreePage user={user} /> : <Navigate to="/" />} />
          <Route path="/ai-tutor" element={user ? <AITutorPage user={user} /> : <Navigate to="/" />} />
          <Route path="/profile" element={user ? <ProfilePage user={user} setUser={setUser} /> : <Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
