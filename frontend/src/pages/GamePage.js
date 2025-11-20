import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Lightbulb, Sparkles, Trophy, X } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function GamePage({ user }) {
  const { subject, topic, level } = useParams();
  const navigate = useNavigate();
  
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
    } catch (error) {
      console.error('Error fetching questions:', error);
      toast.error('Failed to load game');
      navigate('/dashboard');
    }
  };

  const handleProblemClick = (index) => {
    if (matched.includes(index)) return;
    setSelectedProblem(index);
    
    if (selectedSolution !== null) {
      checkMatch(index, selectedSolution);
    }
  };

  const handleSolutionClick = (index) => {
    if (matched.includes(index)) return;
    setSelectedSolution(index);
    
    if (selectedProblem !== null) {
      checkMatch(selectedProblem, index);
    }
  };

  const checkMatch = (problemIdx, solutionIdx) => {
    const problem = questions[problemIdx];
    const solution = questions[solutionIdx];
    
    if (problem.problem && solution.solution && problem.solution === solution.solution) {
      // Correct match
      setMatched([...matched, problemIdx, solutionIdx]);
      setScore(score + 1);
      toast.success('Perfect match! +10 XP');
      
      // Confetti for correct match
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
      
      // Check if game is complete
      if (matched.length + 2 >= questions.length) {
        setTimeout(() => finishGame(), 500);
      }
    } else {
      // Wrong match
      toast.error('Try again!');
    }
    
    setSelectedProblem(null);
    setSelectedSolution(null);
  };

  const finishGame = async () => {
    setIsGameActive(false);
    
    try {
      const res = await axios.post(
        `${API}/game/submit`,
        {
          subject,
          topic,
          level: parseInt(level),
          score,
          time_taken: timer
        },
        { withCredentials: true }
      );
      
      setResultData(res.data);
      setShowResults(true);
      
      // Big confetti celebration
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 }
      });
      
      setTimeout(() => {
        confetti({
          particleCount: 100,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 100,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 250);
      
    } catch (error) {
      console.error('Error submitting game:', error);
      toast.error('Failed to save results');
    }
  };

  if (loading) {
    return (
      <div className=\"min-h-screen flex items-center justify-center\">
        <div className=\"text-center\">
          <div className=\"w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4\"></div>
          <p className=\"text-lg font-medium text-gray-700\">Loading game...</p>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className=\"min-h-screen flex items-center justify-center p-6\" data-testid=\"results-screen\">
        <Card className=\"glass max-w-2xl w-full p-10 rounded-3xl text-center\">
          <div className=\"w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow\">
            <Trophy className=\"w-12 h-12 text-white\" />
          </div>
          
          <h1 className=\"text-4xl font-bold mb-4 gradient-text\">Awesome Job!</h1>
          <p className=\"text-xl text-gray-600 mb-8\">You completed the challenge!</p>
          
          <div className=\"grid grid-cols-3 gap-6 mb-10\">
            <div className=\"glass p-6 rounded-2xl\">
              <p className=\"text-3xl font-bold text-blue-600\">{score}/16</p>
              <p className=\"text-sm text-gray-600 mt-2\">Score</p>
            </div>
            <div className=\"glass p-6 rounded-2xl\">
              <p className=\"text-3xl font-bold text-purple-600\">{timer}s</p>
              <p className=\"text-sm text-gray-600 mt-2\">Time</p>
            </div>
            <div className=\"glass p-6 rounded-2xl\">
              <p className=\"text-3xl font-bold text-green-600\">+{resultData?.xp_earned || 0}</p>
              <p className=\"text-sm text-gray-600 mt-2\">XP Earned</p>
            </div>
          </div>
          
          <div className=\"flex gap-4 justify-center\">
            <Button 
              size=\"lg\" 
              className=\"bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-8\"
              onClick={() => navigate('/dashboard')}
              data-testid=\"back-to-dashboard-btn\"
            >
              Back to Dashboard
            </Button>
            <Button 
              size=\"lg\" 
              variant=\"outline\" 
              className=\"rounded-full px-8\"
              onClick={() => window.location.reload()}
              data-testid=\"play-again-btn\"
            >
              Play Again
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const problems = questions.filter(q => q.problem);
  const solutions = [...questions].sort(() => Math.random() - 0.5);

  return (
    <div className=\"min-h-screen p-6\" data-testid=\"game-page\">
      {/* Header */}
      <div className=\"max-w-7xl mx-auto mb-6\">
        <div className=\"flex items-center justify-between glass p-4 rounded-2xl\">
          <Button 
            variant=\"ghost\" 
            onClick={() => navigate('/dashboard')}
            data-testid=\"back-btn\"
            className=\"rounded-full\"
          >
            <ArrowLeft className=\"w-5 h-5 mr-2\" />
            Back
          </Button>
          
          <div className=\"flex items-center gap-6\">
            <div className=\"text-center\">
              <p className=\"text-2xl font-bold text-blue-600\">{timer}s</p>
              <p className=\"text-xs text-gray-500\">Time</p>
            </div>
            <div className=\"text-center\">
              <p className=\"text-2xl font-bold text-purple-600\">{score}/16</p>
              <p className=\"text-xs text-gray-500\">Score</p>
            </div>
          </div>
          
          <Button 
            variant=\"outline\" 
            size=\"icon\"
            className=\"rounded-full\"
            data-testid=\"hint-btn\"
          >
            <Lightbulb className=\"w-5 h-5\" />
          </Button>
        </div>
      </div>

      {/* Game Grids */}
      <div className=\"max-w-7xl mx-auto\">
        <div className=\"grid lg:grid-cols-2 gap-8\">
          {/* Problems Grid */}
          <div>
            <h2 className=\"text-xl font-bold mb-4 flex items-center gap-2\">
              <Sparkles className=\"w-5 h-5 text-blue-600\" />
              Problems
            </h2>
            <div className=\"grid grid-cols-4 gap-3\">
              {problems.map((q, idx) => (
                <Card
                  key={idx}
                  onClick={() => handleProblemClick(idx)}
                  data-testid={`problem-${idx}`}
                  className={`
                    p-4 rounded-2xl cursor-pointer text-center font-semibold
                    flex items-center justify-center min-h-[80px]
                    ${matched.includes(idx) 
                      ? 'bg-green-200 opacity-50 cursor-not-allowed' 
                      : selectedProblem === idx
                        ? 'bg-blue-500 text-white shadow-xl scale-105'
                        : 'glass hover:scale-105 hover:shadow-lg'
                    }
                  `}
                  style={{ transition: 'all 0.2s ease' }}
                >
                  {matched.includes(idx) ? '✓' : q.problem}
                </Card>
              ))}
            </div>
          </div>

          {/* Solutions Grid */}
          <div>
            <h2 className=\"text-xl font-bold mb-4 flex items-center gap-2\">
              <Trophy className=\"w-5 h-5 text-purple-600\" />
              Solutions
            </h2>
            <div className=\"grid grid-cols-4 gap-3\">
              {solutions.map((q, idx) => (
                <Card
                  key={idx}
                  onClick={() => handleSolutionClick(idx)}
                  data-testid={`solution-${idx}`}
                  className={`
                    p-4 rounded-2xl cursor-pointer text-center font-semibold
                    flex items-center justify-center min-h-[80px]
                    ${matched.includes(idx) 
                      ? 'bg-green-200 opacity-50 cursor-not-allowed' 
                      : selectedSolution === idx
                        ? 'bg-purple-500 text-white shadow-xl scale-105'
                        : 'glass hover:scale-105 hover:shadow-lg'
                    }
                  `}
                  style={{ transition: 'all 0.2s ease' }}
                >
                  {matched.includes(idx) ? '✓' : q.solution}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
