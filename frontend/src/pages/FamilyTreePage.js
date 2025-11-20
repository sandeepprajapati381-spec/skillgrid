import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, Users, UserPlus, Trophy, Sparkles, Crown, Target } from 'lucide-react';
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
      toast.error('Failed to load family tree');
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
      await axios.post(
        `${API}/student/add-friend`,
        { friend_identifier: friendIdentifier },
        { withCredentials: true }
      );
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50" data-testid="family-tree-page">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')} className="rounded-full">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-3">
                <Users className="w-10 h-10 text-blue-600" />
                Family Tree
              </h1>
              <p className="text-gray-600 mt-2">Connect with friends and compete together!</p>
            </div>
          </div>

          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-6 hover:scale-105 transition-transform" data-testid="add-friend-btn">
                <UserPlus className="w-5 h-5 mr-2" />
                Add Friend
              </Button>
            </DialogTrigger>
            <DialogContent className="glass">
              <DialogHeader>
                <DialogTitle>Add a Friend</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">Enter your friend's email or friend code</p>
                <Input
                  value={friendIdentifier}
                  onChange={(e) => setFriendIdentifier(e.target.value)}
                  placeholder="friend@example.com"
                  className="rounded-full"
                  data-testid="friend-identifier-input"
                />
                <Button onClick={handleAddFriend} disabled={adding} className="w-full rounded-full" data-testid="submit-add-friend">
                  {adding ? 'Adding...' : 'Add Friend'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          <Card className="glass p-6 rounded-3xl border-2 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-4xl font-black text-blue-600">{familyTree?.total_friends || 0}</p>
                <p className="text-gray-600 font-semibold mt-2">Total Friends</p>
              </div>
              <Users className="w-12 h-12 text-blue-400" />
            </div>
          </Card>

          <Card className="glass p-6 rounded-3xl border-2 border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-4xl font-black text-purple-600">{familyTree?.user?.xp || 0}</p>
                <p className="text-gray-600 font-semibold mt-2">Your XP</p>
              </div>
              <Trophy className="w-12 h-12 text-purple-400" />
            </div>
          </Card>

          <Card className="glass p-6 rounded-3xl border-2 border-pink-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-4xl font-black text-pink-600">#{Math.floor(Math.random() * 50) + 1}</p>
                <p className="text-gray-600 font-semibold mt-2">Network Rank</p>
              </div>
              <Crown className="w-12 h-12 text-pink-400" />
            </div>
          </Card>
        </div>

        {/* Your Profile */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-600" />
            You
          </h2>
          <Card className="glass p-8 rounded-3xl border-4 border-blue-400 hover:scale-105 transition-all duration-300 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="flex items-center gap-6">
              {familyTree?.user?.avatar ? (
                <div className="w-24 h-24 text-6xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl shadow-xl">
                  {familyTree.user.avatar}
                </div>
              ) : (
                <Avatar className="w-24 h-24 border-4 border-blue-500">
                  <AvatarImage src={familyTree?.user?.picture} />
                  <AvatarFallback className="text-3xl">{familyTree?.user?.name?.[0]}</AvatarFallback>
                </Avatar>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {familyTree?.user?.name}
                  </h3>
                  <Crown className="w-6 h-6 text-yellow-500" />
                </div>
                <div className="flex gap-6">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{familyTree?.user?.xp || 0}</p>
                    <p className="text-sm text-gray-600">Total XP</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-purple-600">{familyTree?.user?.level || 1}</p>
                    <p className="text-sm text-gray-600">Level</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Friends Network */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600" />
            Your Network ({familyTree?.total_friends || 0} friends)
          </h2>
          
          {familyTree?.network?.length > 1 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {familyTree.network.slice(1).map((friend, idx) => (
                <Card key={friend.id} className="glass p-6 rounded-3xl hover:scale-105 transition-all duration-300 cursor-pointer group" data-testid={`friend-${idx}`}>
                  <div className="flex items-center gap-4 mb-4">
                    {friend.avatar ? (
                      <div className="w-16 h-16 text-4xl flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg group-hover:rotate-12 transition-transform">
                        {friend.avatar}
                      </div>
                    ) : (
                      <Avatar className="w-16 h-16 border-2 border-purple-400">
                        <AvatarImage src={friend.picture} />
                        <AvatarFallback className="text-2xl">{friend.name[0]}</AvatarFallback>
                      </Avatar>
                    )}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors">{friend.name}</h3>
                      <p className="text-sm text-gray-500">Level {friend.level}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 glass p-3 rounded-xl text-center">
                      <p className="text-lg font-bold text-blue-600">{friend.xp}</p>
                      <p className="text-xs text-gray-600">XP</p>
                    </div>
                    <div className="flex-1 glass p-3 rounded-xl text-center">
                      <p className="text-lg font-bold text-purple-600">{friend.level}</p>
                      <p className="text-xs text-gray-600">Level</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 rounded-full" size="sm">
                    Challenge
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="glass p-12 rounded-3xl text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No Friends Yet</h3>
              <p className="text-gray-600 mb-6">Add friends to build your learning network!</p>
              <Button onClick={() => setAddDialogOpen(true)} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">
                <UserPlus className="w-5 h-5 mr-2" />
                Add Your First Friend
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
