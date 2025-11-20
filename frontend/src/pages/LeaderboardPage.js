import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ArrowLeft, Trophy, Medal, Award } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LeaderboardPage({ user }) {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get(`${API}/leaderboard`, { withCredentials: true });
      setLeaderboard(res.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <Award className="w-6 h-6 text-blue-500" />;
  };

  return (
    <div className="min-h-screen p-6" data-testid="leaderboard-page">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="rounded-full">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold gradient-text flex items-center gap-3">
            <Trophy className="w-10 h-10" />
            Leaderboard
          </h1>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {leaderboard.map((entry) => (
              <Card
                key={entry.rank}
                className={`glass p-6 rounded-3xl flex items-center gap-6 ${
                  entry.is_current_user ? 'border-4 border-blue-500 shadow-xl' : ''
                }`}
                data-testid={`leaderboard-entry-${entry.rank}`}
              >
                <div className="flex-shrink-0 w-12 text-center">
                  {entry.rank <= 3 ? (
                    getMedalIcon(entry.rank)
                  ) : (
                    <span className="text-2xl font-bold text-gray-500">#{entry.rank}</span>
                  )}
                </div>

                <Avatar className="w-16 h-16">
                  <AvatarImage src={entry.picture} />
                  <AvatarFallback>{entry.name[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h3 className="text-xl font-bold">
                    {entry.name}
                    {entry.is_current_user && (
                      <span className="ml-2 text-sm bg-blue-500 text-white px-2 py-1 rounded-full">You</span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600">Level {entry.level}</p>
                </div>

                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">{entry.xp}</p>
                  <p className="text-sm text-gray-500">XP</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
