import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { LogOut, Users, TrendingUp, BookOpen } from 'lucide-react';
import { logout } from '../utils/auth';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function ParentDashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChildren();
  }, []);

  const fetchChildren = async () => {
    try {
      const res = await axios.get(`${API}/parent/children`, { withCredentials: true });
      setChildren(res.data);
    } catch (error) {
      console.error('Error fetching children:', error);
      toast.error('Failed to load children data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen" data-testid="parent-dashboard">
      <header className="glass border-b border-white/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Parent Dashboard</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="rounded-full">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.picture} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <span className="ml-2">{user.name}</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="rounded-full">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Your Children's Progress</h2>
          <p className="text-gray-600">Monitor learning activities and achievements</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : children.length === 0 ? (
          <Card className="glass p-12 rounded-3xl text-center">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No Children Linked</h3>
            <p className="text-gray-600 mb-6">Link your children's accounts to monitor their progress</p>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">
              Link Child Account
            </Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {children.map((child) => (
              <Card key={child.user.id} className="glass p-6 rounded-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={child.user.picture} />
                    <AvatarFallback>{child.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold">{child.user.name}</h3>
                    <p className="text-gray-600">Level {child.profile.level}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="glass p-4 rounded-2xl text-center">
                    <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{child.profile.xp}</p>
                    <p className="text-xs text-gray-600">Total XP</p>
                  </div>
                  <div className="glass p-4 rounded-2xl text-center">
                    <BookOpen className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{child.profile.streak}</p>
                    <p className="text-xs text-gray-600">Day Streak</p>
                  </div>
                  <div className="glass p-4 rounded-2xl text-center">
                    <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{child.profile.badges?.length || 0}</p>
                    <p className="text-xs text-gray-600">Badges</p>
                  </div>
                </div>

                <Button className="w-full mt-4 rounded-full" variant="outline">
                  View Detailed Report
                </Button>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
