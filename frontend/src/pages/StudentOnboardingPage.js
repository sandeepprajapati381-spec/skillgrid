import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import { Calculator, BookOpen, Atom, Globe, Code, Palette, Music, Trophy, Gamepad2, Camera, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function StudentOnboardingPage({ user, setUser }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    grade: '',
    age: '',
    interests: [],
    avatar: null
  });

  const ageGroups = [
    { value: '6-8', label: '6-8 years', emoji: '🧒' },
    { value: '9-11', label: '9-11 years', emoji: '👦' },
    { value: '12-15', label: '12-15 years', emoji: '👨' }
  ];

  const grades = [
    { value: '1', label: 'Grade 1' },
    { value: '2', label: 'Grade 2' },
    { value: '3', label: 'Grade 3' },
    { value: '4', label: 'Grade 4' },
    { value: '5', label: 'Grade 5' },
    { value: '6', label: 'Grade 6' },
    { value: '7', label: 'Grade 7' },
    { value: '8', label: 'Grade 8' },
    { value: '9', label: 'Grade 9' },
    { value: '10', label: 'Grade 10' }
  ];

  const interests = [
    { id: 'maths', name: 'Maths', icon: Calculator, color: 'from-blue-500 to-cyan-500' },
    { id: 'english', name: 'English', icon: BookOpen, color: 'from-green-500 to-emerald-500' },
    { id: 'science', name: 'Science', icon: Atom, color: 'from-orange-500 to-amber-500' },
    { id: 'sst', name: 'Social Studies', icon: Globe, color: 'from-pink-500 to-rose-500' },
    { id: 'coding', name: 'Coding', icon: Code, color: 'from-purple-500 to-violet-500' },
    { id: 'art', name: 'Art', icon: Palette, color: 'from-red-500 to-orange-500' },
    { id: 'music', name: 'Music', icon: Music, color: 'from-indigo-500 to-blue-500' },
    { id: 'sports', name: 'Sports', icon: Trophy, color: 'from-yellow-500 to-orange-500' },
    { id: 'games', name: 'Gaming', icon: Gamepad2, color: 'from-cyan-500 to-blue-500' },
    { id: 'photography', name: 'Photography', icon: Camera, color: 'from-purple-500 to-pink-500' }
  ];

  const avatars = [
    '🦁', '🐯', '🐻', '🐼', '🦊', '🐨', '🐸', '🦄', '🐉', '🦅',
    '🦉', '🐺', '🦇', '🐙', '🦈', '🐢', '🦖', '🦕', '🦔', '🐰'
  ];

  const toggleInterest = (id) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter(i => i !== id)
        : [...prev.interests, id]
    }));
  };

  const handleSubmit = async () => {
    if (!formData.age || !formData.grade) {
      toast.error('Please complete all required fields');
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        `${API}/auth/complete-onboarding`,
        {
          role: 'student',
          profile: {
            age: formData.age,
            grade: parseInt(formData.grade),
            interests: formData.interests,
            avatar: formData.avatar
          }
        },
        { withCredentials: true }
      );

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setUser({ ...user, role: 'student' });
      toast.success('Welcome to SkillGrid! 🎉');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error) {
      console.error('Error completing onboarding:', error);
      toast.error('Failed to complete onboarding');
    } finally {
      setLoading(false);
    }
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50" data-testid="student-onboarding">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-4xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full mb-6 shadow-lg">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-semibold">Student Onboarding</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Let's Set Up Your Profile!
          </h1>
          <p className="text-lg text-gray-600 mb-6">Help us personalize your learning experience</p>
          <Progress value={progress} className="h-3 max-w-md mx-auto" />
          <p className="text-sm text-gray-500 mt-2">Step {step} of 4</p>
        </div>

        <Card className="glass p-8 sm:p-12 rounded-3xl">
          {step === 1 && (
            <div className="space-y-6" data-testid="age-selection">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">How old are you?</h2>
                <p className="text-gray-600">Select your age group</p>
              </div>
              <div className="grid gap-4">
                {ageGroups.map((age) => (
                  <Card
                    key={age.value}
                    onClick={() => setFormData({ ...formData, age: age.value })}
                    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 ${
                      formData.age === age.value
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-xl'
                        : 'glass hover:shadow-lg'
                    }`}
                    data-testid={`age-${age.value}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-5xl">{age.emoji}</span>
                      <span className="text-2xl font-bold">{age.label}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6" data-testid="grade-selection">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">What grade are you in?</h2>
                <p className="text-gray-600">Select your current grade</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {grades.map((grade) => (
                  <Card
                    key={grade.value}
                    onClick={() => setFormData({ ...formData, grade: grade.value })}
                    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-110 text-center ${
                      formData.grade === grade.value
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-xl'
                        : 'glass hover:shadow-lg'
                    }`}
                    data-testid={`grade-${grade.value}`}
                  >
                    <span className="text-2xl font-bold">{grade.label}</span>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6" data-testid="interests-selection">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">What do you love?</h2>
                <p className="text-gray-600">Select your interests (choose at least 3)</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {interests.map((interest) => {
                  const Icon = interest.icon;
                  const isSelected = formData.interests.includes(interest.id);
                  return (
                    <Card
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 ${
                        isSelected ? 'ring-4 ring-blue-500 shadow-xl' : 'glass hover:shadow-lg'
                      }`}
                      data-testid={`interest-${interest.id}`}
                    >
                      <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${interest.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-center font-bold text-gray-800">{interest.name}</p>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6" data-testid="avatar-selection">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Choose Your Avatar</h2>
                <p className="text-gray-600">Pick your favorite character</p>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-4">
                {avatars.map((avatar, idx) => (
                  <Card
                    key={idx}
                    onClick={() => setFormData({ ...formData, avatar })}
                    className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-110 ${
                      formData.avatar === avatar
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-xl'
                        : 'glass hover:shadow-lg'
                    }`}
                    data-testid={`avatar-${idx}`}
                  >
                    <span className="text-4xl">{avatar}</span>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            {step > 1 ? (
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="rounded-full px-8"
                data-testid="back-btn"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
            ) : (
              <div></div>
            )}

            {step < 4 ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={!formData.age && step === 1 || !formData.grade && step === 2}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-8"
                data-testid="next-btn"
              >
                Next
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-8"
                data-testid="complete-btn"
              >
                {loading ? 'Creating...' : 'Complete Setup'}
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
