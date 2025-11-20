import { Button } from '../components/ui/button';
import { Calculator, BookOpen, Atom, Globe, Code, Sparkles, Trophy, Zap, Users } from 'lucide-react';
import { getAuthUrl } from '../utils/auth';

export default function LandingPage() {
  const subjects = [
    { icon: Calculator, name: 'Maths', color: 'from-blue-500 to-cyan-500' },
    { icon: BookOpen, name: 'English', color: 'from-green-500 to-emerald-500' },
    { icon: Atom, name: 'Science', color: 'from-orange-500 to-amber-500' },
    { icon: Globe, name: 'SST', color: 'from-pink-500 to-rose-500' },
    { icon: Code, name: 'Coding', color: 'from-purple-500 to-violet-500' }
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Learning',
      description: 'Personalized AI tutor adapts to each student\'s pace and style'
    },
    {
      icon: Trophy,
      title: 'Gamified Experience',
      description: 'Earn XP, badges, and compete on leaderboards while learning'
    },
    {
      icon: Zap,
      title: 'Real-Time Feedback',
      description: 'Instant validation and adaptive difficulty for optimal growth'
    },
    {
      icon: Users,
      title: 'Collaborative Learning',
      description: 'Join contests, challenge friends, and learn together'
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      <section className="relative px-6 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-blue-200">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Smart Learning for Curious Kids</span>
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            <span className="gradient-text">Learn. Play. Win.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            SkillGrid transforms education into an exciting adventure with AI-powered games, 
            personalized learning paths, and rewards that keep students engaged and motivated.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              data-testid="get-started-btn"
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-xl btn-glow font-semibold"
              onClick={() => window.location.href = getAuthUrl('/dashboard')}
            >
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-full font-semibold"
            >
              Watch Demo
            </Button>
          </div>
          
          <div className="grid grid-cols-5 gap-4 mt-16 max-w-4xl mx-auto">
            {subjects.map((subject, i) => {
              const Icon = subject.icon;
              return (
                <div 
                  key={i} 
                  className="glass p-6 rounded-3xl card-hover animate-float" 
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">{subject.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">
              Why SkillGrid?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Cutting-edge technology meets playful learning
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="glass p-8 rounded-3xl card-hover text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Transform Learning?
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Join thousands of students already learning smarter with SkillGrid
          </p>
          <Button 
            data-testid="cta-signup-btn"
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-6 text-lg rounded-full shadow-xl font-bold"
            onClick={() => window.location.href = getAuthUrl('/dashboard')}
          >
            Start Learning Now
          </Button>
        </div>
      </section>

      <footer className="px-6 py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-blue-400" />
            <span className="text-2xl font-bold">SkillGrid</span>
          </div>
          <p className="text-gray-400">Smart Learning for the Next Generation</p>
          <p className="text-gray-500 text-sm mt-4">© 2025 SkillGrid. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
