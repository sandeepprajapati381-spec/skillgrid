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
      {/* Hero Section */}
      <section className="relative px-6 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 opacity-50"></div>\n        \n        <div className=\"relative max-w-7xl mx-auto text-center\">\n          <div className=\"inline-block mb-6\">\n            <div className=\"flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-blue-200\">\n              <Sparkles className=\"w-5 h-5 text-blue-600\" />\n              <span className=\"text-sm font-semibold text-blue-600\">Smart Learning for Curious Kids</span>\n            </div>\n          </div>\n          \n          <h1 className=\"text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight\">\n            <span className=\"gradient-text\">Learn. Play. Win.</span>\n          </h1>\n          \n          <p className=\"text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed\">\n            SkillGrid transforms education into an exciting adventure with AI-powered games, \n            personalized learning paths, and rewards that keep students engaged and motivated.\n          </p>\n          \n          <div className=\"flex flex-col sm:flex-row gap-4 justify-center items-center\">\n            <Button \n              data-testid=\"get-started-btn\"\n              size=\"lg\" \n              className=\"bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-xl btn-glow font-semibold\"\n              onClick={() => window.location.href = getAuthUrl('/dashboard')}\n            >\n              Get Started Free\n            </Button>\n            <Button \n              size=\"lg\" \n              variant=\"outline\" \n              className=\"border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-full font-semibold\"\n            >\n              Watch Demo\n            </Button>\n          </div>\n          \n          {/* Floating subjects */}\n          <div className=\"grid grid-cols-5 gap-4 mt-16 max-w-4xl mx-auto\">\n            {subjects.map((subject, i) => {\n              const Icon = subject.icon;\n              return (\n                <div \n                  key={i} \n                  className=\"glass p-6 rounded-3xl card-hover animate-float\" \n                  style={{ animationDelay: `${i * 0.2}s` }}\n                >\n                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>\n                    <Icon className=\"w-8 h-8 text-white\" />\n                  </div>\n                  <p className=\"text-sm font-semibold text-gray-700\">{subject.name}</p>\n                </div>\n              );\n            })}\n          </div>\n        </div>\n      </section>\n\n      {/* Features Section */}\n      <section className=\"px-6 py-20 bg-white/50\">\n        <div className=\"max-w-7xl mx-auto\">\n          <div className=\"text-center mb-16\">\n            <h2 className=\"text-4xl sm:text-5xl font-bold mb-4 gradient-text\">\n              Why SkillGrid?\n            </h2>\n            <p className=\"text-lg text-gray-600 max-w-2xl mx-auto\">\n              Cutting-edge technology meets playful learning\n            </p>\n          </div>\n          \n          <div className=\"grid sm:grid-cols-2 lg:grid-cols-4 gap-8\">\n            {features.map((feature, i) => {\n              const Icon = feature.icon;\n              return (\n                <div key={i} className=\"glass p-8 rounded-3xl card-hover text-center\">\n                  <div className=\"w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg\">\n                    <Icon className=\"w-8 h-8 text-white\" />\n                  </div>\n                  <h3 className=\"text-xl font-bold mb-3 text-gray-800\">{feature.title}</h3>\n                  <p className=\"text-gray-600 leading-relaxed\">{feature.description}</p>\n                </div>\n              );\n            })}\n          </div>\n        </div>\n      </section>\n\n      {/* Demo Section */}\n      <section className=\"px-6 py-20\">\n        <div className=\"max-w-5xl mx-auto text-center\">\n          <h2 className=\"text-4xl sm:text-5xl font-bold mb-8 gradient-text\">\n            See SkillGrid in Action\n          </h2>\n          <div className=\"glass rounded-3xl overflow-hidden shadow-2xl p-4\">\n            <div className=\"aspect-video bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-2xl flex items-center justify-center\">\n              <div className=\"text-center\">\n                <div className=\"w-24 h-24 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4\">\n                  <div className=\"w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2\"></div>\n                </div>\n                <p className=\"text-white font-semibold text-lg\">4×4 Matching Game Demo</p>\n              </div>\n            </div>\n          </div>\n        </div>\n      </section>\n\n      {/* CTA Section */}\n      <section className=\"px-6 py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600\">\n        <div className=\"max-w-4xl mx-auto text-center text-white\">\n          <h2 className=\"text-4xl sm:text-5xl font-bold mb-6\">\n            Ready to Transform Learning?\n          </h2>\n          <p className=\"text-xl mb-10 opacity-90\">\n            Join thousands of students already learning smarter with SkillGrid\n          </p>\n          <Button \n            data-testid=\"cta-signup-btn\"\n            size=\"lg\" \n            className=\"bg-white text-blue-600 hover:bg-gray-100 px-10 py-6 text-lg rounded-full shadow-xl font-bold\"\n            onClick={() => window.location.href = getAuthUrl('/dashboard')}\n          >\n            Start Learning Now\n          </Button>\n        </div>\n      </section>\n\n      {/* Footer */}\n      <footer className=\"px-6 py-12 bg-gray-900 text-white\">\n        <div className=\"max-w-7xl mx-auto text-center\">\n          <div className=\"flex items-center justify-center gap-2 mb-4\">\n            <Sparkles className=\"w-6 h-6 text-blue-400\" />\n            <span className=\"text-2xl font-bold\">SkillGrid</span>\n          </div>\n          <p className=\"text-gray-400\">Smart Learning for the Next Generation</p>\n          <p className=\"text-gray-500 text-sm mt-4\">© 2025 SkillGrid. All rights reserved.</p>\n        </div>\n      </footer>\n    </div>\n  );\n}
