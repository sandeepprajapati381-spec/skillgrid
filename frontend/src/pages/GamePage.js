import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Lightbulb, Sparkles, Trophy, Zap, Timer, Target, Brain } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function GamePage({ user }) {
  const { subject, topic, level } = useParams();
  const navigate = useNavigate();
  
  const [gameType, setGameType] = useState('match'); // match, flashcard, dragdrop, speed
  const [questions, setQuestions] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Flashcard game state
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Speed game state
  const [speedQuestion, setSpeedQuestion] = useState(null);
  const [speedAnswer, setSpeedAnswer] = useState('');

  useEffect(() => {
    fetchQuestions();
  }, [subject, topic, level]);

  useEffect(() => {
    let interval;
    if (isGameActive && !showResults) {
      interval = setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isGameActive, showResults]);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get(`${API}/game/questions/${subject}/${topic}/${level}`, {
        withCredentials: true
      });
      setQuestions(res.data.questions);
      setLoading(false);
      setIsGameActive(true);
      if (gameType === 'speed') setSpeedQuestion(res.data.questions[0]);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load game');
      navigate('/dashboard');
    }
  };

  const handleProblemClick = useCallback((index) => {
    if (matched.includes(index) || !isGameActive) return;
    setSelectedProblem(index);
    if (selectedSolution !== null) {
      checkMatch(index, selectedSolution);
    }
  }, [matched, selectedSolution, isGameActive]);

  const handleSolutionClick = useCallback((index) => {
    if (matched.includes(index) || !isGameActive) return;
    setSelectedSolution(index);
    if (selectedProblem !== null) {
      checkMatch(selectedProblem, index);
    }
  }, [matched, selectedProblem, isGameActive]);

  const checkMatch = (problemIdx, solutionIdx) => {
    const problem = questions[problemIdx];
    const solution = questions[solutionIdx];
    
    if (problem.problem && solution.solution && problem.solution === solution.solution) {
      setMatched([...matched, problemIdx, solutionIdx]);
      setScore(score + 1);
      toast.success('Perfect! +10 XP');
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      
      if (matched.length + 2 >= questions.length) {
        setTimeout(() => finishGame(), 500);
      }
    } else {
      toast.error('Try again!');
    }
    
    setSelectedProblem(null);
    setSelectedSolution(null);
  };

  const handleFlashcard = (correct) => {
    if (correct) {
      setScore(score + 1);
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
    }
    setShowAnswer(false);
    if (currentCard < questions.length - 1) {
      setCurrentCard(currentCard + 1);
    } else {
      finishGame();
    }
  };

  const handleSpeedAnswer = () => {
    if (speedAnswer.toLowerCase().trim() === speedQuestion.solution.toLowerCase().trim()) {
      setScore(score + 1);
      toast.success('Correct!');
      confetti({ particleCount: 30, spread: 50 });
    } else {
      toast.error('Wrong answer!');
    }
    
    setSpeedAnswer('');
    const nextIndex = questions.indexOf(speedQuestion) + 1;
    if (nextIndex < questions.length) {
      setSpeedQuestion(questions[nextIndex]);
    } else {
      finishGame();
    }
  };

  const finishGame = async () => {
    setIsGameActive(false);
    try {
      const res = await axios.post(
        `${API}/game/submit`,
        { subject, topic, level: parseInt(level), score, time_taken: timer },
        { withCredentials: true }
      );
      setResultData(res.data);
      setShowResults(true);
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save results');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  if (showResults) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" data-testid="results-screen">
        <Card className="glass max-w-2xl w-full p-10 rounded-3xl text-center bg-white/10 backdrop-blur-xl border border-white/20">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-white">Awesome Job!</h1>
          <p className="text-xl text-blue-200 mb-8">You completed the challenge!</p>
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl">
              <p className="text-3xl font-bold text-blue-400">{score}/{questions.length}</p>
              <p className="text-sm text-blue-200 mt-2">Score</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl">
              <p className="text-3xl font-bold text-purple-400">{timer}s</p>
              <p className="text-sm text-blue-200 mt-2">Time</p>
            </div>
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl">
              <p className="text-3xl font-bold text-green-400">+{resultData?.xp_earned || 0}</p>
              <p className="text-sm text-blue-200 mt-2">XP Earned</p>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-8" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 bg-white/10 border-white/20 text-white hover:bg-white/20" onClick={() => window.location.reload()}>Play Again</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" data-testid="game-page">
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="rounded-full text-white hover:bg-white/10">
            <ArrowLeft className="w-5 h-5 mr-2" />Back
          </Button>
          
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-400">{timer}s</p>
              <p className="text-xs text-blue-200">Time</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">{score}/{questions.length}</p>
              <p className="text-xs text-blue-200">Score</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button size="sm" variant={gameType === 'match' ? 'default' : 'outline'} onClick={() => setGameType('match')} className="rounded-full bg-blue-600 text-white">Match</Button>
            <Button size="sm" variant={gameType === 'flashcard' ? 'default' : 'outline'} onClick={() => setGameType('flashcard')} className="rounded-full bg-white/10 border-white/20 text-white">Flashcard</Button>
            <Button size="sm" variant={gameType === 'speed' ? 'default' : 'outline'} onClick={() => setGameType('speed')} className="rounded-full bg-white/10 border-white/20 text-white">Speed</Button>
          </div>
        </div>
      </div>

      {gameType === 'match' && (
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-blue-400" />Problems
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {questions.slice(0, 16).map((q, idx) => (
                  <Card
                    key={idx}
                    onClick={() => handleProblemClick(idx)}
                    data-testid={`problem-${idx}`}
                    className={`p-4 rounded-2xl cursor-pointer text-center font-semibold flex items-center justify-center min-h-[80px] transition-all duration-200 ${
                      matched.includes(idx) ? 'bg-green-500 text-white opacity-50 cursor-not-allowed' : 
                      selectedProblem === idx ? 'bg-blue-500 text-white shadow-xl scale-105' : 
                      'bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:scale-105 hover:bg-white/20'
                    }`}
                  >
                    {matched.includes(idx) ? '✓' : q.problem}
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <Trophy className="w-5 h-5 text-purple-400" />Solutions
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {[...questions].sort(() => 0.5 - Math.random()).slice(0, 16).map((q, idx) => (
                  <Card
                    key={idx}
                    onClick={() => handleSolutionClick(idx)}
                    data-testid={`solution-${idx}`}
                    className={`p-4 rounded-2xl cursor-pointer text-center font-semibold flex items-center justify-center min-h-[80px] transition-all duration-200 ${
                      matched.includes(idx) ? 'bg-green-500 text-white opacity-50 cursor-not-allowed' : 
                      selectedSolution === idx ? 'bg-purple-500 text-white shadow-xl scale-105' : 
                      'bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:scale-105 hover:bg-white/20'
                    }`}
                  >
                    {matched.includes(idx) ? '✓' : q.solution}
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {gameType === 'flashcard' && questions[currentCard] && (
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <p className="text-blue-200">Card {currentCard + 1} of {questions.length}</p>
          </div>
          <Card 
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-12 rounded-3xl cursor-pointer hover:scale-105 transition-all min-h-[400px] flex flex-col items-center justify-center"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            {!showAnswer ? (
              <div className="text-center">
                <Brain className="w-16 h-16 text-blue-400 mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-white mb-4">{questions[currentCard].problem}</h2>
                <p className="text-blue-200">Click to reveal answer</p>
              </div>
            ) : (
              <div className="text-center w-full">
                <Zap className="w-16 h-16 text-purple-400 mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-white mb-8">{questions[currentCard].solution}</h2>
                <div className="flex gap-4 justify-center">
                  <Button onClick={() => handleFlashcard(false)} variant="outline" size="lg" className="rounded-full bg-red-500/20 border-red-500/30 text-white hover:bg-red-500/30">Wrong</Button>
                  <Button onClick={() => handleFlashcard(true)} size="lg" className="rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white">Correct</Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}

      {gameType === 'speed' && speedQuestion && (
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-12 rounded-3xl">
            <div className="text-center mb-8">
              <Timer className="w-16 h-16 text-orange-400 mx-auto mb-4" />
              <h2 className="text-4xl font-bold text-white mb-6">{speedQuestion.problem}</h2>
              <input
                type="text"
                value={speedAnswer}
                onChange={(e) => setSpeedAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSpeedAnswer()}
                placeholder="Type your answer..."
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white text-2xl text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <Button onClick={handleSpeedAnswer} size="lg" className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-12">
                Submit
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
