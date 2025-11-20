import { Button } from '../components/ui/button';
import { Calculator, BookOpen, Atom, Globe, Code, Sparkles, Trophy, Zap, Users, Brain, Target, Rocket, Star, ArrowRight, Play, CheckCircle, Award, TrendingUp } from 'lucide-react';
import { getAuthUrl } from '../utils/auth';

export default function LandingPage() {
  const subjects = [
    { icon: Calculator, name: 'Maths', color: '#3A82F7', gradient: 'from-blue-500 via-blue-400 to-cyan-400' },
    { icon: BookOpen, name: 'English', color: '#22C55E', gradient: 'from-green-500 via-emerald-400 to-teal-400' },
    { icon: Atom, name: 'Science', color: '#F97316', gradient: 'from-orange-500 via-amber-400 to-yellow-400' },
    { icon: Globe, name: 'SST', color: '#EC4899', gradient: 'from-pink-500 via-rose-400 to-red-400' },
    { icon: Code, name: 'Coding', color: '#A855F7', gradient: 'from-purple-500 via-violet-400 to-indigo-400' }
  ];

  const features = [
    { icon: Brain, title: 'AI-Powered Tutor', desc: 'Smart AI adapts to each student\'s learning pace and style', color: 'from-blue-500 to-cyan-500' },
    { icon: Trophy, title: 'Gamified Learning', desc: 'Earn XP, unlock badges, and climb leaderboards', color: 'from-purple-500 to-pink-500' },
    { icon: Zap, title: 'Real-Time Feedback', desc: 'Instant validation with adaptive difficulty', color: 'from-orange-500 to-amber-500' },
    { icon: Target, title: 'Personalized Path', desc: 'Customized learning journey for every child', color: 'from-green-500 to-emerald-500' },
    { icon: Users, title: 'Collaborate & Compete', desc: 'Join contests and challenge friends', color: 'from-red-500 to-rose-500' },
    { icon: Award, title: 'Track Progress', desc: 'Detailed analytics for parents and teachers', color: 'from-indigo-500 to-purple-500' }
  ];

  const stats = [
    { value: '10K+', label: 'Active Students' },
    { value: '500+', label: 'Teachers' },
    { value: '1M+', label: 'Games Played' },
    { value: '98%', label: 'Success Rate' }
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'Parent', text: 'My daughter loves SkillGrid! Her math scores improved by 40% in just 2 months.', avatar: 'SJ' },
    { name: 'Michael Chen', role: 'Teacher', text: 'The AI question generator saves me hours. My students are more engaged than ever!', avatar: 'MC' },
    { name: 'Emily Davis', role: 'Student, Age 12', text: 'Learning is so fun now! I compete with my friends and earn cool badges.', avatar: 'ED' }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full mb-8 shadow-lg animate-pulse-glow">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold">AI-Powered Smart Learning Platform</span>
            </div>
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Learn. Play. Win.
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              Transform education into an <span className="text-blue-600 font-bold">exciting adventure</span> with AI-powered games, 
              personalized learning paths, and rewards that keep students <span className="text-purple-600 font-bold">engaged</span> and <span className="text-pink-600 font-bold">motivated</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Button 
                data-testid="get-started-btn"
                size="lg" 
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-12 py-8 text-xl rounded-full shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300 font-bold group"
                onClick={() => window.location.href = getAuthUrl('/dashboard')}
              >
                Start Learning Free
                <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-3 border-purple-600 text-purple-600 hover:bg-purple-50 px-12 py-8 text-xl rounded-full font-bold hover:scale-105 transition-all duration-300 group"
              >
                <Play className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {stats.map((stat, i) => (
                <div key={i} className="glass p-6 rounded-3xl hover:scale-105 transition-transform duration-300">
                  <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">{stat.value}</p>
                  <p className="text-gray-600 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Subject Cards - Floating Animation */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {subjects.map((subject, i) => {
              const Icon = subject.icon;
              return (
                <div 
                  key={i}
                  className="group cursor-pointer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="glass p-8 rounded-3xl hover:scale-110 transition-all duration-500 hover:shadow-2xl relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${subject.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${subject.gradient} flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:rotate-12 transition-transform duration-500`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-lg font-bold text-gray-800 group-hover:scale-110 transition-transform">{subject.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-6 py-24 bg-white/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4 font-semibold">
              <Rocket className="w-4 h-4" />
              Why Choose SkillGrid?
            </div>
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to make learning fun, engaging, and effective
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={i} 
                  className="glass p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl group cursor-pointer"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Game Demo Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Experience the Magic
            </h2>
            <p className="text-xl text-gray-600">See how our 4×4 matching game makes learning addictive</p>
          </div>
          
          <div className="glass rounded-3xl overflow-hidden shadow-2xl hover:shadow-purple-500/30 transition-all duration-500">
            <div className="relative aspect-video bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center group cursor-pointer">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
              <div className="relative">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-2xl">
                  <Play className="w-16 h-16 text-white ml-2" />
                </div>
                <p className="text-white text-2xl font-bold mt-6 text-center">Watch Game Demo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative px-6 py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white mb-6">Loved by Thousands</h2>
            <p className="text-xl text-white/90">See what parents, teachers, and students are saying</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">{testimonial.name}</p>
                    <p className="text-white/80 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-white/90 leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <div className="glass p-16 rounded-3xl">
            <h2 className="text-5xl sm:text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Ready to Transform Learning?
            </h2>
            <p className="text-2xl text-gray-700 mb-10 font-medium">
              Join 10,000+ students already learning smarter with SkillGrid
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
              <Button 
                data-testid="cta-signup-btn"
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-8 text-xl rounded-full shadow-2xl font-bold hover:scale-105 transition-all duration-300 group"
                onClick={() => window.location.href = getAuthUrl('/dashboard')}
              >
                Start Free Today
                <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="flex items-center justify-center gap-8 text-gray-600">
              <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-600" />No credit card required</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-600" />Free forever</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-600" />Cancel anytime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-black text-white">SkillGrid</span>
            </div>
            <p className="text-gray-400 mb-6 text-lg">Smart Learning for the Next Generation</p>
            <div className="flex gap-8 mb-8">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">About</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Features</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-gray-500 text-sm">&copy; 2025 SkillGrid. All rights reserved. Made with ❤️ for students</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
