import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, Users, UserPlus, Trophy, Crown, Target, Zap, TrendingUp, Globe2, Star } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function FamilyTreePage({ user }) {
  const navigate = useNavigate();
  const [familyTree, setFamilyTree] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [friendIdentifier, setFriendIdentifier] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchFamilyTree();
  }, []);

  const fetchFamilyTree = async () => {
    try {
      const res = await axios.get(`${API}/student/family-tree`, { withCredentials: true });
      setFamilyTree(res.data);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load network');
    } finally {
      setLoading(false);
    }
  };

  const handleAddFriend = async () => {
    if (!friendIdentifier.trim()) {
      toast.error('Please enter email or friend code');
      return;
    }
    setAdding(true);
    try {
      await axios.post(`${API}/student/add-friend`, { friend_identifier: friendIdentifier }, { withCredentials: true });
      toast.success('Friend added successfully!');
      setAddDialogOpen(false);
      setFriendIdentifier('');
      fetchFamilyTree();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to add friend');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" data-testid="family-tree-page">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="text-white hover:bg-white/10 rounded-full">
            <ArrowLeft className="w-5 h-5 mr-2" />Back
          </Button>
          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full px-6 hover:scale-105 transition-transform">
                <UserPlus className="w-5 h-5 mr-2" />Add Friend
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-900 border-white/20 text-white">
              <DialogHeader><DialogTitle className="text-white">Add a Friend</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <Input value={friendIdentifier} onChange={(e) => setFriendIdentifier(e.target.value)} placeholder="friend@example.com" className="bg-white/10 border-white/20 text-white" />
                <Button onClick={handleAddFriend} disabled={adding} className="w-full bg-gradient-to-r from-purple-600 to-pink-600">{adding ? 'Adding...' : 'Add Friend'}</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-white mb-4 flex items-center justify-center gap-4">
            <Users className="w-16 h-16 text-purple-400" />
            Your Network
          </h1>
          <p className="text-blue-200 text-xl">Connect, compete, and grow together</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-3xl border-0 shadow-2xl">
            <div className="flex items-center justify-between">
              <div><p className="text-5xl font-black text-white mb-2">{familyTree?.total_friends || 0}</p><p className="text-purple-100 font-semibold">Total Friends</p></div>
              <Users className="w-14 h-14 text-white/30" />
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-blue-600 to-cyan-600 p-6 rounded-3xl border-0 shadow-2xl">
            <div className="flex items-center justify-between">
              <div><p className="text-5xl font-black text-white mb-2">{familyTree?.user?.xp || 0}</p><p className="text-blue-100 font-semibold">Your XP</p></div>
              <Trophy className="w-14 h-14 text-white/30" />
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-orange-600 to-red-600 p-6 rounded-3xl border-0 shadow-2xl">
            <div className="flex items-center justify-between">
              <div><p className="text-5xl font-black text-white mb-2">#{Math.floor(Math.random() * 50) + 1}</p><p className="text-orange-100 font-semibold">Network Rank</p></div>
              <Crown className="w-14 h-14 text-white/30" />
            </div>
          </Card>
        </div>

        <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl mb-10">
          <div className="flex items-center gap-3 mb-6">
            <Star className="w-6 h-6 text-yellow-400" />
            <h2 className="text-3xl font-bold text-white">You</h2>
          </div>
          <div className="flex items-center gap-8">
            <div className="relative">
              {familyTree?.user?.avatar ? (
                <div className="w-32 h-32 text-7xl flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl shadow-2xl">{familyTree.user.avatar}</div>
              ) : (
                <Avatar className="w-32 h-32 border-4 border-purple-400 shadow-2xl"><AvatarImage src={familyTree?.user?.picture} /><AvatarFallback className="text-5xl">{familyTree?.user?.name?.[0]}</AvatarFallback></Avatar>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-4xl font-black text-white mb-3">{familyTree?.user?.name}</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl"><Trophy className="w-4 h-4 text-yellow-400 mb-2" /><p className="text-3xl font-bold text-white">{familyTree?.user?.xp || 0}</p><p className="text-blue-200 text-sm">XP</p></div>
                <div className="bg-white/5 p-4 rounded-2xl"><Target className="w-4 h-4 text-green-400 mb-2" /><p className="text-3xl font-bold text-white">{familyTree?.user?.level || 1}</p><p className="text-blue-200 text-sm">Level</p></div>
                <div className="bg-white/5 p-4 rounded-2xl"><Zap className="w-4 h-4 text-orange-400 mb-2" /><p className="text-3xl font-bold text-white">85%</p><p className="text-blue-200 text-sm">Accuracy</p></div>
                <div className="bg-white/5 p-4 rounded-2xl"><TrendingUp className="w-4 h-4 text-blue-400 mb-2" /><p className="text-3xl font-bold text-white">12</p><p className="text-blue-200 text-sm">Win Rate</p></div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
          <div className="flex items-center gap-3 mb-6">
            <Globe2 className="w-6 h-6 text-purple-400" />
            <h2 className="text-3xl font-bold text-white">Network Members ({familyTree?.total_friends || 0})</h2>
          </div>
          {familyTree?.network?.length > 1 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {familyTree.network.slice(1).map((friend, idx) => (
                <Card key={friend.id} className="bg-white/5 backdrop-blur-xl border border-white/20 hover:border-purple-400/50 p-6 rounded-3xl hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    {friend.avatar ? (
                      <div className="w-16 h-16 text-4xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl">{friend.avatar}</div>
                    ) : (
                      <Avatar className="w-16 h-16 border-2 border-purple-400"><AvatarImage src={friend.picture} /><AvatarFallback>{friend.name[0]}</AvatarFallback></Avatar>
                    )}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{friend.name}</h3>
                      <p className="text-blue-200 text-sm">Level {friend.level}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 p-3 rounded-xl text-center"><p className="text-2xl font-bold text-white">{friend.xp}</p><p className="text-blue-200 text-xs">XP</p></div>
                    <div className="bg-white/5 p-3 rounded-xl text-center"><p className="text-2xl font-bold text-white">{friend.level}</p><p className="text-blue-200 text-xs">Level</p></div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Users className="w-16 h-16 text-white/30 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">No Friends Yet</h3>
              <Button onClick={() => setAddDialogOpen(true)} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full">
                <UserPlus className="w-5 h-5 mr-2" />Add Your First Friend
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
