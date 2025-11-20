import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Progress } from '../components/ui/progress';
import { 
  Calculator, BookOpen, Atom, Globe, Code, 
  Sparkles, Trophy, Zap, LogOut, User, Target,
  TrendingUp, Award, Flame
} from 'lucide-react';
import { logout } from '../utils/auth';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function StudentDashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, subjectsRes] = await Promise.all([
        axios.get(`${API}/student/profile`, { withCredentials: true }),
        axios.get(`${API}/subjects`, { withCredentials: true })
      ]);

      setProfile(profileRes.data);
      setSubjects(subjectsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate('/');
  };

  const getXPProgress = () => {
    if (!profile) return 0;
    const currentLevelXP = (profile.level - 1) * 1000;
    const nextLevelXP = profile.level * 1000;
    const progress = ((profile.xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return Math.min(100, Math.max(0, progress));
  };

  const iconMap = {
    Calculator, BookOpen, Atom, Globe, Code
  };

  if (loading) {
    return (
      <div className=\"min-h-screen flex items-center justify-center\">
        <div className=\"w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin\"></div>
      </div>
    );
  }

  return (
    <div className=\"min-h-screen\" data-testid=\"student-dashboard\">
      {/* Header */}
      <header className=\"glass border-b border-white/30 sticky top-0 z-50\">
        <div className=\"max-w-7xl mx-auto px-6 py-4 flex items-center justify-between\">
          <div className=\"flex items-center gap-3\">
            <Sparkles className=\"w-8 h-8 text-blue-600\" />
            <span className=\"text-2xl font-bold gradient-text\">SkillGrid</span>
          </div>

          <nav className=\"hidden md:flex items-center gap-6\">
            <Button variant=\"ghost\" onClick={() => navigate('/dashboard')} data-testid=\"nav-home\">
              Home
            </Button>
            <Button variant=\"ghost\" onClick={() => navigate('/leaderboard')} data-testid=\"nav-leaderboard\">
              <Trophy className=\"w-4 h-4 mr-2\" />
              Leaderboard
            </Button>
            <Button variant=\"ghost\" onClick={() => navigate('/ai-tutor')} data-testid=\"nav-ai-tutor\">
              <Sparkles className=\"w-4 h-4 mr-2\" />
              AI Tutor
            </Button>
          </nav>

          <div className=\"flex items-center gap-4\">
            <Button 
              variant=\"outline\" 
              onClick={() => navigate('/profile')}
              data-testid=\"profile-btn\"
              className=\"rounded-full\"
            >
              <Avatar className=\"w-8 h-8\">
                <AvatarImage src={user.picture} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <span className=\"ml-2 hidden sm:inline\">{user.name}</span>
            </Button>
            <Button 
              variant=\"ghost\" 
              size=\"icon\" 
              onClick={handleLogout}
              data-testid=\"logout-btn\"
              className=\"rounded-full\"
            >
              <LogOut className=\"w-5 h-5\" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className=\"max-w-7xl mx-auto px-6 py-8\">
        {/* Welcome & Stats */}
        <div className=\"mb-8\">
          <h1 className=\"text-3xl sm:text-4xl font-bold mb-2\">
            Welcome back, <span className=\"gradient-text\">{user.name.split(' ')[0]}</span>! 👋
          </h1>
          <p className=\"text-gray-600\">Ready to level up your skills today?</p>
        </div>

        {/* Stats Cards */}
        <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10\">
          <Card className=\"glass p-6 rounded-3xl card-hover border-2 border-blue-200\">
            <div className=\"flex items-center justify-between mb-4\">
              <div className=\"w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center\">
                <Target className=\"w-6 h-6 text-white\" />
              </div>
              <span className=\"text-3xl font-bold text-blue-600\">{profile?.level || 1}</span>
            </div>
            <p className=\"text-sm font-semibold text-gray-700\">Current Level</p>
            <Progress value={getXPProgress()} className=\"mt-3 h-2\" />
            <p className=\"text-xs text-gray-500 mt-2\">{profile?.xp || 0} XP</p>
          </Card>

          <Card className=\"glass p-6 rounded-3xl card-hover border-2 border-purple-200\">
            <div className=\"flex items-center justify-between mb-4\">
              <div className=\"w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center\">
                <Flame className=\"w-6 h-6 text-white\" />
              </div>
              <span className=\"text-3xl font-bold text-purple-600\">{profile?.streak || 0}</span>
            </div>
            <p className=\"text-sm font-semibold text-gray-700\">Day Streak</p>
            <p className=\"text-xs text-gray-500 mt-2\">Keep it going!</p>
          </Card>

          <Card className=\"glass p-6 rounded-3xl card-hover border-2 border-orange-200\">
            <div className=\"flex items-center justify-between mb-4\">
              <div className=\"w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center\">
                <Award className=\"w-6 h-6 text-white\" />
              </div>
              <span className=\"text-3xl font-bold text-orange-600\">{profile?.badges?.length || 0}</span>
            </div>
            <p className=\"text-sm font-semibold text-gray-700\">Badges Earned</p>
            <p className=\"text-xs text-gray-500 mt-2\">Collect them all!</p>
          </Card>

          <Card className=\"glass p-6 rounded-3xl card-hover border-2 border-green-200\">
            <div className=\"flex items-center justify-between mb-4\">
              <div className=\"w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center\">
                <TrendingUp className=\"w-6 h-6 text-white\" />
              </div>
              <span className=\"text-3xl font-bold text-green-600\">85%</span>
            </div>
            <p className=\"text-sm font-semibold text-gray-700\">Accuracy</p>
            <p className=\"text-xs text-gray-500 mt-2\">Amazing work!</p>
          </Card>
        </div>

        {/* Daily Challenge */}
        <Card className=\"glass p-8 rounded-3xl mb-10 border-2 border-yellow-200 overflow-hidden relative\">
          <div className=\"absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full -mr-16 -mt-16 opacity-20\"></div>
          <div className=\"relative\">
            <div className=\"flex items-center gap-3 mb-4\">
              <Zap className=\"w-8 h-8 text-yellow-600\" />
              <h2 className=\"text-2xl font-bold\">Daily Challenge</h2>
            </div>
            <p className=\"text-gray-600 mb-6\">Complete today's challenge to earn bonus XP!</p>
            <Button 
              size=\"lg\" 
              className=\"bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white rounded-full px-8\"
              data-testid=\"daily-challenge-btn\"
            >
              Start Challenge
            </Button>
          </div>
        </Card>

        {/* Subjects Grid */}
        <div>
          <h2 className=\"text-2xl font-bold mb-6 flex items-center gap-2\">
            <BookOpen className=\"w-7 h-7 text-blue-600\" />
            Choose Your Subject
          </h2>
          <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6\">
            {subjects.map((subject) => {
              const Icon = iconMap[subject.icon] || BookOpen;
              return (
                <Card
                  key={subject.id}
                  className=\"glass p-8 rounded-3xl card-hover cursor-pointer border-2 hover:border-blue-400\"
                  onClick={() => navigate(`/game/${subject.id}/select/1`)}
                  data-testid={`subject-${subject.id}`}
                  style={{ borderColor: subject.color + '40' }}
                >
                  <div 
                    className=\"w-20 h-20 rounded-3xl flex items-center justify-center mb-4 shadow-lg\"
                    style={{ background: `linear-gradient(135deg, ${subject.color}, ${subject.color}dd)` }}
                  >
                    <Icon className=\"w-10 h-10 text-white\" />
                  </div>
                  <h3 className=\"text-2xl font-bold mb-2\" style={{ color: subject.color }}>
                    {subject.name}
                  </h3>
                  <p className=\"text-gray-600 text-sm\">Practice and master {subject.name.toLowerCase()}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
