import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Zap, Brain, Target, Users, Clock, Shuffle, Grid3x3, Trophy, Swords } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function GameSelectionPage() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  const gameTypes = [
    { id: 'match', name: '4x4 Match Grid', icon: Grid3x3, desc: 'Match problems with solutions', color: 'from-blue-500 to-cyan-500', difficulty: 'Medium' },
    { id: 'flashcard', name: 'Flashcards', icon: Shuffle, desc: 'Quick recall practice', color: 'from-purple-500 to-pink-500', difficulty: 'Easy' },
    { id: 'speed', name: 'Speed Challenge', icon: Zap, desc: 'Answer as fast as you can', color: 'from-orange-500 to-red-500', difficulty: 'Hard' },
    { id: 'quiz', name: 'Multiple Choice', icon: Brain, desc: 'Choose the right answer', color: 'from-green-500 to-emerald-500', difficulty: 'Easy' },
    { id: 'fill', name: 'Fill in Blanks', icon: Target, desc: 'Complete the sentence', color: 'from-indigo-500 to-purple-500', difficulty: 'Medium' },
    { id: 'battle', name: 'Battle Mode', icon: Swords, desc: 'Compete with friends', color: 'from-red-500 to-pink-500', difficulty: 'Expert' },
    { id: 'team', name: 'Team Challenge', icon: Users, desc: 'Collaborate to win', color: 'from-teal-500 to-cyan-500', difficulty: 'Medium' },
    { id: 'race', name: 'Time Race', icon: Clock, desc: 'Beat the clock', color: 'from-yellow-500 to-orange-500', difficulty: 'Hard' }
  ];

  useEffect(() => {
    fetchTopics();
  }, [subject]);

  const fetchTopics = async () => {
    try {
      const res = await axios.get(`${API}/subjects/${subject}/topics`, { withCredentials: true });
      setTopics(res.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="text-white hover:bg-white/10 rounded-full mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" />Back to Dashboard
        </Button>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">Choose Your Game Mode</h1>
          <p className="text-blue-200 text-xl">Pick a style that matches your learning preference</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {gameTypes.map((game) => {
            const Icon = game.icon;
            return (
              <Card key={game.id} className="group bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 p-6 rounded-3xl cursor-pointer hover:scale-105 transition-all" onClick={() => navigate(`/game/${subject}/${topics[0]?.id || 'general'}/${game.id}/1`)}>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center mb-4 shadow-xl group-hover:rotate-12 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{game.name}</h3>
                <p className="text-blue-200 text-sm mb-3">{game.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-3 py-1 bg-white/10 rounded-full text-white">{game.difficulty}</span>
                  {game.id === 'battle' && <Trophy className="w-4 h-4 text-yellow-400" />}
                  {game.id === 'team' && <Users className="w-4 h-4 text-green-400" />}
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-6">Select Topic</h2>
          <div className="grid sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {topics.map((topic) => (
              <Button key={topic.id} variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/20 h-auto py-4 rounded-2xl" onClick={() => navigate(`/game/${subject}/${topic.id}/match/1`)}>
                {topic.name}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
