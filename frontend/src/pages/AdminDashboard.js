import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { LogOut, Users, GraduationCap, UserCheck, Gamepad2 } from 'lucide-react';
import { logout } from '../utils/auth';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function AdminDashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API}/admin/stats`, { withCredentials: true });
      setStats(res.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load statistics');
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
    <div className="min-h-screen" data-testid="admin-dashboard">
      <header className="glass border-b border-white/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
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
          <h2 className="text-3xl font-bold mb-2">System Overview</h2>
          <p className="text-gray-600">Monitor platform performance and user activity</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <Card className="glass p-6 rounded-3xl card-hover border-2 border-blue-200">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-blue-600">{stats?.total_users || 0}</p>
                <p className="text-sm text-gray-600 mt-2">Total Users</p>
              </Card>

              <Card className="glass p-6 rounded-3xl card-hover border-2 border-green-200">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-green-600">{stats?.total_students || 0}</p>
                <p className="text-sm text-gray-600 mt-2">Students</p>
              </Card>

              <Card className="glass p-6 rounded-3xl card-hover border-2 border-purple-200">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <UserCheck className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-purple-600">{stats?.total_teachers || 0}</p>
                <p className="text-sm text-gray-600 mt-2">Teachers</p>
              </Card>

              <Card className="glass p-6 rounded-3xl card-hover border-2 border-orange-200">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                  <Gamepad2 className="w-8 h-8 text-white" />
                </div>
                <p className="text-3xl font-bold text-orange-600">{stats?.total_games_played || 0}</p>
                <p className="text-sm text-gray-600 mt-2">Games Played</p>
              </Card>
            </div>

            <Card className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">Platform Management</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 rounded-2xl">
                  User Management
                </Button>
                <Button variant="outline" className="h-20 rounded-2xl">
                  Content Moderation
                </Button>
                <Button variant="outline" className="h-20 rounded-2xl">
                  Analytics Reports
                </Button>
              </div>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}
