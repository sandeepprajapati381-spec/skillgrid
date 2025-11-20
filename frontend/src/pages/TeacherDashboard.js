import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { LogOut, Plus, Users, Sparkles, BookOpen } from 'lucide-react';
import { logout } from '../utils/auth';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function TeacherDashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassDesc, setNewClassDesc] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get(`${API}/teacher/classes`, { withCredentials: true });
      setClasses(res.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      toast.error('Failed to load classes');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClass = async () => {
    if (!newClassName.trim()) {
      toast.error('Please enter a class name');
      return;
    }

    try {
      await axios.post(
        `${API}/teacher/class`,
        { name: newClassName, description: newClassDesc },
        { withCredentials: true }
      );
      toast.success('Class created successfully!');
      setCreateDialogOpen(false);
      setNewClassName('');
      setNewClassDesc('');
      fetchClasses();
    } catch (error) {
      console.error('Error creating class:', error);
      toast.error('Failed to create class');
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen" data-testid="teacher-dashboard">
      <header className="glass border-b border-white/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Teacher Dashboard</h1>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">My Classes</h2>
            <p className="text-gray-600">Manage your classes and students</p>
          </div>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">
                <Plus className="w-5 h-5 mr-2" />
                Create Class
              </Button>
            </DialogTrigger>
            <DialogContent className="glass">
              <DialogHeader>
                <DialogTitle>Create New Class</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Class Name</Label>
                  <Input
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    placeholder="e.g., Grade 5 Mathematics"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Description (Optional)</Label>
                  <Input
                    value={newClassDesc}
                    onChange={(e) => setNewClassDesc(e.target.value)}
                    placeholder="e.g., Advanced problem solving"
                    className="mt-2"
                  />
                </div>
                <Button onClick={handleCreateClass} className="w-full rounded-full">
                  Create Class
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : classes.length === 0 ? (
          <Card className="glass p-12 rounded-3xl text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No Classes Yet</h3>
            <p className="text-gray-600 mb-6">Create your first class to get started</p>
            <Button
              onClick={() => setCreateDialogOpen(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Class
            </Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls) => (
              <Card key={cls.id} className="glass p-6 rounded-3xl card-hover">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{cls.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{cls.description || 'No description'}</p>
                
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-gray-500" />
                  <span className="text-sm text-gray-600">{cls.students?.length || 0} students</span>
                </div>

                <div className="glass p-3 rounded-xl mb-4">
                  <p className="text-xs text-gray-500 mb-1">Join Code</p>
                  <p className="text-lg font-bold text-blue-600">{cls.join_code}</p>
                </div>

                <Button variant="outline" className="w-full rounded-full">
                  Manage Class
                </Button>
              </Card>
            ))}
          </div>
        )}

        {/* AI Question Generator */}
        <Card className="glass p-8 rounded-3xl mt-10 border-2 border-purple-200">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold">AI Question Generator</h2>
          </div>
          <p className="text-gray-600 mb-6">Generate custom questions for your classes using AI</p>
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full">
            Generate Questions
          </Button>
        </Card>
      </main>
    </div>
  );
}
