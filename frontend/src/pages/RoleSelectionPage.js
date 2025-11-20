import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { GraduationCap, Users, BookOpen, Shield, Sparkles } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function RoleSelectionPage({ user, setUser }) {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(false);

  const roles = [
    { 
      id: 'student', 
      name: 'Student', 
      icon: GraduationCap, 
      color: 'from-blue-500 to-cyan-500',
      description: 'Learn through fun games and AI tutoring',
      emoji: '🎓'
    },
    { 
      id: 'parent', 
      name: 'Parent', 
      icon: Users, 
      color: 'from-green-500 to-emerald-500',
      description: 'Monitor your child\'s learning progress',
      emoji: '👨‍👩‍👧'
    },
    { 
      id: 'teacher', 
      name: 'Teacher', 
      icon: BookOpen, 
      color: 'from-purple-500 to-pink-500',
      description: 'Manage classes and create content',
      emoji: '👨‍🏫'
    },
    { 
      id: 'admin', 
      name: 'Admin', 
      icon: Shield, 
      color: 'from-orange-500 to-red-500',
      description: 'Platform management and analytics',
      emoji: '⚙️'
    }
  ];

  const handleRoleSelect = async (role) => {
    if (role === 'student') {
      navigate('/onboarding/student');
    } else {
      setLoading(true);
      try {
        await axios.post(
          `${API}/auth/update-role`,
          { role },
          { withCredentials: true }
        );
        setUser({ ...user, role });
        toast.success(`Welcome, ${role}!`);
        navigate('/dashboard');
      } catch (error) {
        console.error('Error updating role:', error);
        toast.error('Failed to update role');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-6xl w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full mb-6 shadow-lg">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-semibold">Welcome to SkillGrid</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Who are you?
            </span>
          </h1>
          <p className="text-xl text-gray-600">Select your role to get started</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="role-selection">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.id}
                onClick={() => !loading && handleRoleSelect(role.id)}
                data-testid={`role-${role.id}`}
                className={`glass p-8 rounded-3xl cursor-pointer transition-all duration-500 hover:scale-110 hover:shadow-2xl group ${
                  selectedRole === role.id ? 'ring-4 ring-blue-500' : ''
                } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="text-center">
                  <div className={`w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${role.color} flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform duration-500`}>
                    <span className="text-5xl">{role.emoji}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{role.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{role.description}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">You can change your role later in settings</p>
        </div>
      </div>
    </div>
  );
}
