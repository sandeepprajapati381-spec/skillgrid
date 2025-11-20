import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, Trophy, Medal, Award, Crown, Star, TrendingUp, Flame, Zap } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LeaderboardPage({ user }) {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('global');

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get(`${API}/leaderboard`, { withCredentials: true });
      setLeaderboard(res.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalComponent = (rank) => {
    if (rank === 1) return <Crown className="w-8 h-8 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-8 h-8 text-gray-400" />;
    if (rank === 3) return <Medal className="w-8 h-8 text-amber-600" />;
    return null;
  };

  const getRankBadgeColor = (rank) => {
    if (rank === 1) return 'from-yellow-400 to-orange-500';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-amber-500 to-orange-600';
    return 'from-blue-400 to-purple-500';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const topThree = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50" data-testid="leaderboard-page">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')} className="rounded-full">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent flex items-center gap-3">
                <Trophy className="w-12 h-12 text-yellow-500" />
                Leaderboard
              </h1>
              <p className="text-gray-600 mt-2">Compete with top learners worldwide</p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <Button variant={filter === 'global' ? 'default' : 'outline'} onClick={() => setFilter('global')} className="rounded-full">
              Global
            </Button>
            <Button variant={filter === 'friends' ? 'default' : 'outline'} onClick={() => setFilter('friends')} className="rounded-full">
              Friends
            </Button>
          </div>
        </div>

        {/* Podium - Top 3 */}
        {topThree.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-500" />
              Top Performers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {/* 2nd Place */}
              {topThree[1] && (
                <div className="order-1 md:order-1" data-testid="rank-2">
                  <Card className="glass p-8 rounded-3xl text-center hover:scale-105 transition-all duration-500 border-4 border-gray-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-400 opacity-10"></div>
                    <div className="relative">
                      <div className="w-24 h-24 mx-auto mb-4 relative">
                        <Avatar className="w-24 h-24 border-4 border-gray-400">
                          <AvatarImage src={topThree[1].picture} />
                          <AvatarFallback className="text-3xl">{topThree[1].name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center shadow-xl">
                          <span className="text-white font-black text-xl">2</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{topThree[1].name}</h3>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Medal className="w-6 h-6 text-gray-400" />
                        <span className="text-sm text-gray-600 font-semibold">Silver Medal</span>
                      </div>
                      <div className="glass p-4 rounded-2xl">
                        <p className="text-3xl font-black text-gray-700">{topThree[1].xp}</p>
                        <p className="text-sm text-gray-600">XP Points</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* 1st Place - Larger */}
              {topThree[0] && (
                <div className="order-0 md:order-2 md:scale-110 md:-mt-8" data-testid="rank-1">
                  <Card className="glass p-10 rounded-3xl text-center hover:scale-105 transition-all duration-500 border-4 border-yellow-400 relative overflow-hidden animate-pulse-glow">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-orange-300 opacity-20"></div>
                    <div className="relative">
                      <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-2 animate-bounce" />
                      <div className="w-32 h-32 mx-auto mb-4 relative">
                        <Avatar className="w-32 h-32 border-4 border-yellow-400">
                          <AvatarImage src={topThree[0].picture} />
                          <AvatarFallback className="text-4xl">{topThree[0].name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                          <span className="text-white font-black text-2xl">1</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-black mb-2 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                        {topThree[0].name}
                      </h3>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Trophy className="w-8 h-8 text-yellow-500" />
                        <span className="text-lg text-yellow-700 font-bold">Champion</span>
                      </div>
                      <div className="glass p-6 rounded-2xl bg-gradient-to-br from-yellow-50 to-orange-50">
                        <p className="text-4xl font-black bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                          {topThree[0].xp}
                        </p>
                        <p className="text-sm text-gray-600 font-semibold">XP Points</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* 3rd Place */}
              {topThree[2] && (
                <div className="order-2 md:order-3" data-testid="rank-3">
                  <Card className="glass p-8 rounded-3xl text-center hover:scale-105 transition-all duration-500 border-4 border-amber-500 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-orange-300 opacity-10"></div>
                    <div className="relative">
                      <div className="w-24 h-24 mx-auto mb-4 relative">
                        <Avatar className="w-24 h-24 border-4 border-amber-600">
                          <AvatarImage src={topThree[2].picture} />
                          <AvatarFallback className="text-3xl">{topThree[2].name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-xl">
                          <span className="text-white font-black text-xl">3</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{topThree[2].name}</h3>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Medal className="w-6 h-6 text-amber-600" />
                        <span className="text-sm text-gray-600 font-semibold">Bronze Medal</span>
                      </div>
                      <div className="glass p-4 rounded-2xl">
                        <p className="text-3xl font-black text-amber-700">{topThree[2].xp}</p>
                        <p className="text-sm text-gray-600">XP Points</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Rest of Leaderboard */}
        {rest.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              All Rankings
            </h2>
            <div className="space-y-3">
              {rest.map((entry) => (
                <Card
                  key={entry.rank}
                  className={`glass p-6 rounded-3xl flex items-center gap-6 hover:scale-102 transition-all duration-300 ${
                    entry.is_current_user ? 'border-4 border-blue-500 shadow-2xl bg-gradient-to-r from-blue-50 to-purple-50' : ''
                  }`}
                  data-testid={`rank-${entry.rank}`}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getRankBadgeColor(entry.rank)} flex items-center justify-center text-white font-black text-2xl shadow-lg`}>
                    {entry.rank}
                  </div>

                  <Avatar className="w-16 h-16 border-2 border-purple-400">
                    <AvatarImage src={entry.picture} />
                    <AvatarFallback className="text-2xl">{entry.name[0]}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-gray-800">{entry.name}</h3>
                      {entry.is_current_user && (
                        <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-bold">YOU</span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span className="text-sm text-gray-600">Level {entry.level}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-600">Streak: 5d</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {entry.xp}
                    </p>
                    <p className="text-sm text-gray-500 font-semibold">XP</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
