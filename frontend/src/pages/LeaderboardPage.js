import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, Trophy, Medal, Crown, Users, Target, Flame, Zap, Globe2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LeaderboardPage({ user }) {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  const countries = ['🇺🇸', '🇬🇧', '🇮🇳', '🇨🇦', '🇦🇺', '🇩🇪', '🇫🇷', '🇯🇵'];

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get(`${API}/leaderboard`, { withCredentials: true });
      setLeaderboard(res.data.map((entry, i) => ({ ...entry, country: countries[i % countries.length] })));
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  const topThree = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" data-testid="leaderboard-page">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="text-white hover:bg-white/10 rounded-full mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" />Back
        </Button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 backdrop-blur-xl px-6 py-3 rounded-full mb-6">
            <Globe2 className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-200 font-semibold">Global Rankings</span>
          </div>
          <h1 className="text-6xl font-black text-white mb-4 flex items-center justify-center gap-4">
            <Trophy className="w-16 h-16 text-yellow-400" />
            World Leaderboard
          </h1>
          <p className="text-blue-200 text-xl">Compete with top learners worldwide</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {topThree[1] && (
            <Card className="bg-gradient-to-br from-gray-700 to-gray-900 border-2 border-gray-400 p-8 rounded-3xl text-center hover:scale-105 transition-all shadow-2xl">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                <Medal className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl mb-2">{topThree[1].country}</div>
              <Avatar className="w-24 h-24 border-4 border-gray-400 mx-auto mb-4">
                <AvatarImage src={topThree[1].picture} />
                <AvatarFallback>{topThree[1].name[0]}</AvatarFallback>
              </Avatar>
              <h3 className="text-2xl font-bold text-white mb-2">{topThree[1].name}</h3>
              <p className="text-gray-300 mb-4">Silver Champion</p>
              <div className="bg-white/10 p-4 rounded-2xl">
                <p className="text-4xl font-black text-white">{topThree[1].xp}</p>
                <p className="text-gray-300 text-sm">Total XP</p>
              </div>
            </Card>
          )}

          {topThree[0] && (
            <Card className="md:scale-110 md:-mt-8 bg-gradient-to-br from-yellow-600 to-orange-700 border-4 border-yellow-400 p-10 rounded-3xl text-center hover:scale-105 transition-all shadow-2xl">
              <Crown className="w-16 h-16 text-yellow-300 mx-auto mb-3 animate-bounce" />
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl animate-pulse-glow">
                <Trophy className="w-12 h-12 text-white" />
              </div>
              <div className="text-5xl mb-2">{topThree[0].country}</div>
              <Avatar className="w-32 h-32 border-4 border-yellow-300 mx-auto mb-4 shadow-2xl">
                <AvatarImage src={topThree[0].picture} />
                <AvatarFallback>{topThree[0].name[0]}</AvatarFallback>
              </Avatar>
              <h3 className="text-3xl font-black text-white mb-2">{topThree[0].name}</h3>
              <p className="text-yellow-100 font-bold text-lg mb-4">World Champion</p>
              <div className="bg-white/20 p-6 rounded-2xl">
                <p className="text-5xl font-black text-white">{topThree[0].xp}</p>
                <p className="text-yellow-100 font-semibold">Total XP</p>
              </div>
            </Card>
          )}

          {topThree[2] && (
            <Card className="bg-gradient-to-br from-amber-700 to-orange-900 border-2 border-amber-500 p-8 rounded-3xl text-center hover:scale-105 transition-all shadow-2xl">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
                <Medal className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl mb-2">{topThree[2].country}</div>
              <Avatar className="w-24 h-24 border-4 border-amber-600 mx-auto mb-4">
                <AvatarImage src={topThree[2].picture} />
                <AvatarFallback>{topThree[2].name[0]}</AvatarFallback>
              </Avatar>
              <h3 className="text-2xl font-bold text-white mb-2">{topThree[2].name}</h3>
              <p className="text-amber-200 mb-4">Bronze Champion</p>
              <div className="bg-white/10 p-4 rounded-2xl">
                <p className="text-4xl font-black text-white">{topThree[2].xp}</p>
                <p className="text-amber-200 text-sm">Total XP</p>
              </div>
            </Card>
          )}
        </div>

        {rest.length > 0 && (
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3"><Users className="w-6 h-6 text-blue-400" />Global Rankings</h2>
            <div className="space-y-3">
              {rest.map((entry) => (
                <div key={entry.rank} className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${entry.is_current_user ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-2 border-blue-400' : 'bg-white/5 hover:bg-white/10'}`}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-black">{entry.rank}</div>
                  <div className="text-3xl">{entry.country}</div>
                  <Avatar className="w-14 h-14 border-2 border-white/20"><AvatarImage src={entry.picture} /><AvatarFallback>{entry.name[0]}</AvatarFallback></Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{entry.name}</h3>
                      {entry.is_current_user && <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-bold">YOU</span>}
                    </div>
                    <div className="flex items-center gap-4 text-blue-200 text-sm">
                      <span><Flame className="w-4 h-4 inline mr-1 text-orange-400" />Level {entry.level}</span>
                      <span><Target className="w-4 h-4 inline mr-1 text-green-400" />85%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-white">{entry.xp}</p>
                    <p className="text-blue-200 text-sm">XP</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
