import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Progress } from '../components/ui/progress';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell } from 'recharts';
import { Calculator, BookOpen, Atom, Globe, Code, Sparkles, Trophy, LogOut, Target, TrendingUp, Award, Flame, Users, Zap, Brain, Crown, Calendar, Clock, BarChart3, Activity } from 'lucide-react';
import { logout } from '../utils/auth';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function StudentDashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const weeklyData = [
    { day: 'Mon', xp: 45, games: 3 },
    { day: 'Tue', xp: 78, games: 5 },
    { day: 'Wed', xp: 92, games: 6 },
    { day: 'Thu', xp: 65, games: 4 },
    { day: 'Fri', xp: 120, games: 8 },
    { day: 'Sat', xp: 85, games: 5 },
    { day: 'Sun', xp: 55, games: 3 }
  ];

  const subjectMastery = [
    { subject: 'Maths', mastery: 85 },
    { subject: 'English', mastery: 72 },
    { subject: 'Science', mastery: 90 },
    { subject: 'SST', mastery: 68 },
    { subject: 'Coding', mastery: 78 }
  ];

  const timeDistribution = [
    { name: 'Maths', value: 35, color: '#3A82F7' },
    { name: 'English', value: 25, color: '#22C55E' },
    { name: 'Science', value: 20, color: '#F97316' },
    { name: 'Coding', value: 20, color: '#A855F7' }
  ];

  const achievements = [
    { icon: Trophy, title: 'First Win', desc: 'Complete your first game', earned: true, color: 'from-yellow-400 to-orange-500' },
    { icon: Flame, title: 'Week Warrior', desc: '7-day streak', earned: true, color: 'from-red-400 to-orange-500' },
    { icon: Crown, title: 'Top 10', desc: 'Reach top 10 leaderboard', earned: false, color: 'from-purple-400 to-pink-500' },
    { icon: Brain, title: 'Genius', desc: '100% accuracy in 5 games', earned: false, color: 'from-blue-400 to-cyan-500' }
  ];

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
      console.error('Error:', error);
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

  const iconMap = { Calculator, BookOpen, Atom, Globe, Code };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" data-testid="student-dashboard">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <header className="relative bg-white/5 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">SkillGrid</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => navigate('/dashboard')}>Home</Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => navigate('/leaderboard')}><Trophy className="w-4 h-4 mr-2" />Leaderboard</Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => navigate('/family-tree')}><Users className="w-4 h-4 mr-2" />Network</Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => navigate('/ai-tutor')}><Brain className="w-4 h-4 mr-2" />AI Tutor</Button>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-full" onClick={() => navigate('/profile')}>
              <Avatar className="w-8 h-8"><AvatarImage src={user.picture} /><AvatarFallback>{user.name[0]}</AvatarFallback></Avatar>
              <span className="ml-2 hidden sm:inline">{user.name}</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-white hover:bg-white/10 rounded-full"><LogOut className="w-5 h-5" /></Button>
          </div>
        </div>
      </header>

      <main className="relative max-w-7xl mx-auto px-6 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
            <p className="text-blue-200 text-lg">Ready to level up your skills today?</p>
          </div>
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-3xl">
              <div className="flex items-center gap-3">
                <Calendar className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="text-white font-bold">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</p>
                  <p className="text-blue-200 text-sm">{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-3xl border-0 shadow-2xl hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center"><Target className="w-8 h-8 text-white" /></div>
              <div className="text-right"><p className="text-5xl font-black text-white">{profile?.level || 1}</p></div>
            </div>
            <p className="text-white/80 font-semibold mb-3">Current Level</p>
            <Progress value={getXPProgress()} className="h-2 bg-white/20" />
            <p className="text-white/80 text-sm mt-2">{profile?.xp || 0} / {(profile?.level || 1) * 1000} XP</p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-3xl border-0 shadow-2xl hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center"><Flame className="w-8 h-8 text-white" /></div>
              <div className="text-right"><p className="text-5xl font-black text-white">{profile?.streak || 0}</p></div>
            </div>
            <p className="text-white/80 font-semibold mb-3">Day Streak</p>
            <div className="flex gap-1">{[...Array(7)].map((_, i) => <div key={i} className={`flex-1 h-2 rounded-full ${i < (profile?.streak || 0) ? 'bg-white' : 'bg-white/20'}`}></div>)}</div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-3xl border-0 shadow-2xl hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center"><Award className="w-8 h-8 text-white" /></div>
              <div className="text-right"><p className="text-5xl font-black text-white">{profile?.badges?.length || 0}</p></div>
            </div>
            <p className="text-white/80 font-semibold">Badges Earned</p>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-emerald-500 p-6 rounded-3xl border-0 shadow-2xl hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center"><TrendingUp className="w-8 h-8 text-white" /></div>
              <div className="text-right"><p className="text-5xl font-black text-white">85%</p></div>
            </div>
            <p className="text-white/80 font-semibold">Accuracy</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Activity className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">Weekly Progress</h2>
              </div>
              <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-full">View All</Button>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="xp" stroke="#3B82F6" fillOpacity={1} fill="url(#colorXp)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Time Spent</h2>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={timeDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {timeDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {timeDistribution.map((item, i) => <div key={i} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div><span className="text-white text-sm">{item.name}</span></div><span className="text-white font-bold">{item.value}%</span></div>)}
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Subject Mastery</h2>
            </div>
            <div className="space-y-4">
              {subjectMastery.map((item, i) => <div key={i}><div className="flex items-center justify-between mb-2"><span className="text-white font-semibold">{item.subject}</span><span className="text-white font-bold">{item.mastery}%</span></div><Progress value={item.mastery} className="h-3" /></div>)}
            </div>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">Achievements</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, i) => {
                const Icon = achievement.icon;
                return <div key={i} className={`p-4 rounded-2xl ${achievement.earned ? `bg-gradient-to-br ${achievement.color}` : 'bg-white/5'} ${achievement.earned ? 'scale-100' : 'scale-95 opacity-50'} transition-all`}><div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-3"><Icon className="w-6 h-6 text-white" /></div><h3 className="text-white font-bold text-sm mb-1">{achievement.title}</h3><p className="text-white/70 text-xs">{achievement.desc}</p></div>;
              })}
            </div>
          </Card>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Zap className="w-7 h-7 text-yellow-400" />
              <h2 className="text-3xl font-bold text-white">Start Learning</h2>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => {
              const Icon = iconMap[subject.icon] || BookOpen;
              return <Card key={subject.id} className="group bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 p-8 rounded-3xl cursor-pointer hover:scale-105 transition-all duration-500" onClick={() => navigate(`/game/${subject.id}/select/1`)} data-testid={`subject-${subject.id}`}><div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4 shadow-2xl group-hover:scale-110 transition-transform" style={{ background: `linear-gradient(135deg, ${subject.color}, ${subject.color}dd)` }}><Icon className="w-10 h-10 text-white" /></div><h3 className="text-2xl font-bold mb-2 text-white">{subject.name}</h3><p className="text-blue-200 text-sm">Master {subject.name.toLowerCase()} with fun games</p></Card>;
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
