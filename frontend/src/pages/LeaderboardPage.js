import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Progress } from '../components/ui/progress';
import { ArrowLeft, Trophy, Medal, Crown, Users, Target, Flame, Zap, Globe2, Star, Swords, TrendingUp, Award, Share2, MessageCircle, UserPlus, Filter } from 'lucide-react';
import confetti from 'canvas-confetti';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LeaderboardPage({ user }) {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('global');
  const [timeFilter, setTimeFilter] = useState('alltime');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  
  const countries = ['🇺🇸', '🇬🇧', '🇮🇳', '🇨🇦', '🇦🇺', '🇩🇪', '🇫🇷', '🇯🇵', '🇰🇷', '🇧🇷', '🇲🇽', '🇮🇹', '🇪🇸', '🇳🇱', '🇸🇪'];

  useEffect(() => {
    fetchLeaderboard();
    const interval = setInterval(fetchLeaderboard, 10000);
    return () => clearInterval(interval);
  }, [filter, timeFilter]);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get(`${API}/leaderboard`, { withCredentials: true });
      setLeaderboard(res.data.map((entry, i) => ({
        ...entry,
        country: countries[i % countries.length],
        trend: Math.random() > 0.5 ? 'up' : 'down',
        changeXP: Math.floor(Math.random() * 50) + 10,
        online: Math.random() > 0.3
      })));
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChallenge = (opponent) => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    // Navigate to battle mode
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`I'm ranked #${leaderboard.findIndex(e => e.is_current_user) + 1} on SkillGrid!`);
    alert('Copied to clipboard! Share your rank!');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  const topThree = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);
  const myRank = leaderboard.findIndex(e => e.is_current_user) + 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" data-testid="leaderboard-page">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="text-white hover:bg-white/10 rounded-full">
            <ArrowLeft className="w-5 h-5 mr-2" />Back
          </Button>
          {myRank > 0 && (
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl border-0">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-white/80 text-sm">Your Rank</p>
                  <p className="text-4xl font-black text-white">#{myRank}</p>
                </div>
                <Button size="sm" onClick={handleShare} className="bg-white/20 hover:bg-white/30 text-white rounded-full">
                  <Share2 className="w-4 h-4 mr-1" />Share
                </Button>
              </div>
            </Card>
          )}
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 backdrop-blur-xl px-6 py-3 rounded-full mb-6 animate-pulse">
            <Globe2 className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-200 font-semibold">Live Global Rankings</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          <h1 className="text-7xl font-black text-white mb-4 flex items-center justify-center gap-4">
            <Trophy className="w-20 h-20 text-yellow-400 animate-bounce" />
            Champions Arena
          </h1>
          <p className="text-blue-200 text-2xl mb-6">Compete. Dominate. Inspire.</p>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <Button variant={filter === 'global' ? 'default' : 'outline'} onClick={() => setFilter('global')} className={`rounded-full ${filter === 'global' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}>
              <Globe2 className="w-4 h-4 mr-2" />Global
            </Button>
            <Button variant={filter === 'friends' ? 'default' : 'outline'} onClick={() => setFilter('friends')} className={`rounded-full ${filter === 'friends' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}>
              <Users className="w-4 h-4 mr-2" />Friends
            </Button>
            <Button variant={filter === 'country' ? 'default' : 'outline'} onClick={() => setFilter('country')} className={`rounded-full ${filter === 'country' ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}>
              <Filter className="w-4 h-4 mr-2" />Country
            </Button>
          </div>

          <div className="flex items-center justify-center gap-3">
            {['All Time', 'This Month', 'This Week', 'Today'].map((time) => (
              <Button key={time} size="sm" variant="ghost" className="text-white/60 hover:text-white hover:bg-white/10 text-xs">
                {time}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {topThree[1] && (
            <Card className="order-1 bg-gradient-to-br from-gray-700 to-gray-900 border-4 border-gray-400 p-8 rounded-3xl text-center hover:scale-105 transition-all shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-400/20 to-transparent"></div>
              <div className="relative">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                      <Medal className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 text-5xl">{topThree[1].country}</div>
                    {topThree[1].online && <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 border-4 border-gray-900 rounded-full"></div>}
                  </div>
                </div>
                <Avatar className="w-28 h-28 border-4 border-gray-400 mx-auto mb-4 shadow-2xl">
                  <AvatarImage src={topThree[1].picture} />
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-gray-300 to-gray-500">{topThree[1].name[0]}</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-bold text-white mb-2">{topThree[1].name}</h3>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Medal className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-300 font-semibold">Silver Champion</span>
                </div>
                <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl mb-4">
                  <p className="text-5xl font-black text-white mb-1">{topThree[1].xp}</p>
                  <p className="text-gray-300 text-sm">Total XP</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => { setSelectedUser(topThree[1]); setShowProfile(true); }} className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-full">
                    <UserPlus className="w-4 h-4 mr-1" />Add
                  </Button>
                  <Button size="sm" onClick={() => handleChallenge(topThree[1])} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-full">
                    <Swords className="w-4 h-4 mr-1" />Challenge
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {topThree[0] && (
            <Card className="order-0 md:order-2 md:scale-110 md:-mt-8 bg-gradient-to-br from-yellow-600 to-orange-700 border-4 border-yellow-400 p-10 rounded-3xl text-center hover:scale-105 transition-all shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 to-transparent"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8">
                <div className="relative">
                  <Crown className="w-20 h-20 text-yellow-300 animate-bounce drop-shadow-2xl" />
                  <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-50 animate-pulse"></div>
                </div>
              </div>
              <div className="relative pt-8">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse-glow">
                      <Trophy className="w-16 h-16 text-white" />
                    </div>
                    <div className="absolute -top-3 -right-3 text-6xl">{topThree[0].country}</div>
                    {topThree[0].online && <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 border-4 border-yellow-600 rounded-full animate-pulse"></div>}
                  </div>
                </div>
                <Avatar className="w-36 h-36 border-4 border-yellow-300 mx-auto mb-4 shadow-2xl">
                  <AvatarImage src={topThree[0].picture} />
                  <AvatarFallback className="text-5xl bg-gradient-to-br from-yellow-400 to-orange-500">{topThree[0].name[0]}</AvatarFallback>
                </Avatar>
                <h3 className="text-3xl font-black text-white mb-2 drop-shadow-lg">{topThree[0].name}</h3>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Trophy className="w-6 h-6 text-yellow-200" />
                  <span className="text-yellow-100 font-bold text-lg">World Champion</span>
                </div>
                <div className="bg-white/20 backdrop-blur-xl p-6 rounded-2xl mb-4">
                  <p className="text-6xl font-black text-white mb-1">{topThree[0].xp}</p>
                  <p className="text-yellow-100 font-semibold">Total XP</p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-300" />
                    <span className="text-green-300 text-sm">+{topThree[0].changeXP} today</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => { setSelectedUser(topThree[0]); setShowProfile(true); }} className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-full">
                    <UserPlus className="w-4 h-4 mr-1" />Follow
                  </Button>
                  <Button size="sm" onClick={() => handleChallenge(topThree[0])} className="flex-1 bg-white hover:bg-white/90 text-yellow-700 font-bold rounded-full">
                    <Swords className="w-4 h-4 mr-1" />Challenge
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {topThree[2] && (
            <Card className="order-2 bg-gradient-to-br from-amber-700 to-orange-900 border-4 border-amber-500 p-8 rounded-3xl text-center hover:scale-105 transition-all shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
              <div className="relative">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                      <Medal className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 text-5xl">{topThree[2].country}</div>
                    {topThree[2].online && <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 border-4 border-amber-900 rounded-full"></div>}
                  </div>
                </div>
                <Avatar className="w-28 h-28 border-4 border-amber-600 mx-auto mb-4 shadow-2xl">
                  <AvatarImage src={topThree[2].picture} />
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-amber-500 to-orange-600">{topThree[2].name[0]}</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-bold text-white mb-2">{topThree[2].name}</h3>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Medal className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-200 font-semibold">Bronze Champion</span>
                </div>
                <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl mb-4">
                  <p className="text-5xl font-black text-white mb-1">{topThree[2].xp}</p>
                  <p className="text-amber-200 text-sm">Total XP</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => { setSelectedUser(topThree[2]); setShowProfile(true); }} className="flex-1 bg-white/10 hover:bg-white/20 text-white rounded-full">
                    <UserPlus className="w-4 h-4 mr-1" />Add
                  </Button>
                  <Button size="sm" onClick={() => handleChallenge(topThree[2])} className="flex-1 bg-amber-600 hover:bg-amber-700 text-white rounded-full">
                    <Swords className="w-4 h-4 mr-1" />Challenge
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>

        {rest.length > 0 && (
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <Users className="w-8 h-8 text-blue-400" />
                Global Rankings
              </h2>
              <div className="flex items-center gap-2 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Live</span>
              </div>
            </div>
            <div className="space-y-3">
              {rest.map((entry) => (
                <div key={entry.rank} className={`group flex items-center gap-4 p-4 rounded-2xl transition-all hover:scale-102 cursor-pointer ${entry.is_current_user ? 'bg-gradient-to-r from-blue-600/40 to-purple-600/40 border-2 border-blue-400 shadow-xl' : 'bg-white/5 hover:bg-white/10'}`}>
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg ${entry.rank <= 10 ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-gradient-to-br from-blue-500 to-cyan-500'}`}>
                    {entry.rank}
                  </div>
                  <div className="text-4xl">{entry.country}</div>
                  <div className="relative">
                    <Avatar className="w-16 h-16 border-2 border-white/20">
                      <AvatarImage src={entry.picture} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xl">{entry.name[0]}</AvatarFallback>
                    </Avatar>
                    {entry.online && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-slate-900 rounded-full animate-pulse"></div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white">{entry.name}</h3>
                      {entry.is_current_user && <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full font-bold animate-pulse">YOU</span>}
                      {entry.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm">
                      <span className="flex items-center gap-1 text-blue-200">
                        <Flame className="w-4 h-4 text-orange-400" />Level {entry.level}
                      </span>
                      <span className="flex items-center gap-1 text-blue-200">
                        <Target className="w-4 h-4 text-green-400" />85% Acc
                      </span>
                      <span className="flex items-center gap-1 text-blue-200">
                        <Star className="w-4 h-4 text-yellow-400" />5d Streak
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-black text-white">{entry.xp}</p>
                    <p className="text-blue-200 text-sm">XP</p>
                    <div className="flex items-center gap-1 text-xs text-green-400 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>+{entry.changeXP}</span>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-full" onClick={() => { setSelectedUser(entry); setShowProfile(true); }}>
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full" onClick={() => handleChallenge(entry)}>
                      <Swords className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <Dialog open={showProfile} onOpenChange={setShowProfile}>
        <DialogContent className="bg-slate-900 border-white/20 text-white max-w-2xl">
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">Player Profile</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-24 h-24 border-4 border-blue-500">
                    <AvatarImage src={selectedUser.picture} />
                    <AvatarFallback className="text-4xl">{selectedUser.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-white mb-2">{selectedUser.name}</h3>
                    <div className="flex items-center gap-2 text-blue-200">
                      <span className="text-2xl">{selectedUser.country}</span>
                      <span>Rank #{selectedUser.rank}</span>
                      {selectedUser.online && <span className="flex items-center gap-1 text-green-400"><div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>Online</span>}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-white/10 p-4 rounded-2xl text-center">
                    <p className="text-3xl font-bold text-blue-400">{selectedUser.xp}</p>
                    <p className="text-blue-200 text-sm">Total XP</p>
                  </Card>
                  <Card className="bg-white/10 p-4 rounded-2xl text-center">
                    <p className="text-3xl font-bold text-purple-400">{selectedUser.level}</p>
                    <p className="text-blue-200 text-sm">Level</p>
                  </Card>
                  <Card className="bg-white/10 p-4 rounded-2xl text-center">
                    <p className="text-3xl font-bold text-green-400">85%</p>
                    <p className="text-blue-200 text-sm">Win Rate</p>
                  </Card>
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">
                    <UserPlus className="w-4 h-4 mr-2" />Add Friend
                  </Button>
                  <Button className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full" onClick={() => handleChallenge(selectedUser)}>
                    <Swords className="w-4 h-4 mr-2" />Challenge
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
