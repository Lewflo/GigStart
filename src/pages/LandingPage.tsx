import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, Zap, Award, Briefcase, 
  TrendingUp, Users, Star, Play, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/Navbar';

export default function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleStart = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Effects */}
        <div className="absolute inset-0 dot-grid opacity-50"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-8">
            <Sparkles className="w-4 h-4 text-[#CFFF00]" />
            <span className="text-sm font-medium text-[#CFFF00]">New modules added weekly</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Prove your skill.
            <br />
            <span className="text-[#CFFF00]">Unlock the gig.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
            SkillGrade is a fast assessment platform for freelancers. 
            Pass a module, earn a badge, and unlock real gigs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleStart}
              className="btn-accent text-lg px-8 py-6"
            >
              Start Assessment
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/modules')}
              className="btn-outline text-lg px-8 py-6"
            >
              <Play className="mr-2 w-5 h-5" />
              View Modules
            </Button>
          </div>
          
          {/* Trust Badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#CFFF00]" />
              <span>Free to start</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#CFFF00]" />
              <span>Instant grading</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#CFFF00]" />
              <span>Real gigs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CFFF00] mb-2">10+</div>
              <div className="text-muted-foreground">Skill Modules</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CFFF00] mb-2">5K+</div>
              <div className="text-muted-foreground">Assessments</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CFFF00] mb-2">85%</div>
              <div className="text-muted-foreground">Pass Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#CFFF00] mb-2">200+</div>
              <div className="text-muted-foreground">Gigs Posted</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why SkillGrade?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to prove your skills and land your next gig.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="w-12 h-12 rounded-xl bg-[#CFFF00]/20 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-[#CFFF00]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Grading</h3>
              <p className="text-muted-foreground">
                Get your results in seconds with our AI-powered grading system. 
                No waiting, no bias.
              </p>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/20 flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-[#00D9FF]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Earn Badges</h3>
              <p className="text-muted-foreground">
                Collect badges for each skill you master. Show them off on your 
                profile and applications.
              </p>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="w-12 h-12 rounded-xl bg-[#FF6B6B]/20 flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-[#FF6B6B]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Unlock Gigs</h3>
              <p className="text-muted-foreground">
                Pass modules to unlock real freelance gigs from verified clients 
                looking for proven talent.
              </p>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="w-12 h-12 rounded-xl bg-[#9B59B6]/20 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-[#9B59B6]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Detailed Feedback</h3>
              <p className="text-muted-foreground">
                Get specific suggestions for improvement with every submission. 
                Learn as you go.
              </p>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="w-12 h-12 rounded-xl bg-[#F39C12]/20 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-[#F39C12]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">LinkedIn-Style Profile</h3>
              <p className="text-muted-foreground">
                Build a professional profile with your skills, experience, and 
                badges. Let clients find you.
              </p>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="w-12 h-12 rounded-xl bg-[#1ABC9C]/20 flex items-center justify-center mb-6">
                <Star className="w-6 h-6 text-[#1ABC9C]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Random Tasks</h3>
              <p className="text-muted-foreground">
                Every assessment is different. Practice with varied tasks and 
                build real-world skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to your next gig.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#CFFF00] text-gray-900 flex items-center justify-center text-xl font-bold">
                1
              </div>
              <div className="neon-card p-8 bg-card/50 backdrop-blur h-full">
                <h3 className="text-2xl font-semibold mb-4 mt-4">Pick a Module</h3>
                <p className="text-muted-foreground">
                  Choose from 10+ skill modules across copywriting, support, 
                  data entry, and more. Each module mirrors real client work.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#CFFF00] text-gray-900 flex items-center justify-center text-xl font-bold">
                2
              </div>
              <div className="neon-card p-8 bg-card/50 backdrop-blur h-full">
                <h3 className="text-2xl font-semibold mb-4 mt-4">Submit Your Work</h3>
                <p className="text-muted-foreground">
                  Complete the task following the brief and constraints. 
                  Submit your answer and get graded instantly.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#CFFF00] text-gray-900 flex items-center justify-center text-xl font-bold">
                3
              </div>
              <div className="neon-card p-8 bg-card/50 backdrop-blur h-full">
                <h3 className="text-2xl font-semibold mb-4 mt-4">Get Graded & Unlock</h3>
                <p className="text-muted-foreground">
                  Receive a detailed score with feedback. Pass to earn a badge 
                  and unlock gigs matching your skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Freelancers Who Proved It</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from freelancers who used SkillGrade to land their next gig.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#CFFF00] to-[#00D9FF] flex items-center justify-center text-xl font-bold text-gray-900">
                  R
                </div>
                <div>
                  <div className="font-semibold">Rina Martinez</div>
                  <div className="text-sm text-muted-foreground">Freelance Writer</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                "I passed the copywriting module in 20 minutes. The next day I 
                picked up a product description gig. The feedback was incredibly helpful!"
              </p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#CFFF00] text-[#CFFF00]" />
                ))}
              </div>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#9B59B6] flex items-center justify-center text-xl font-bold text-gray-900">
                  B
                </div>
                <div>
                  <div className="font-semibold">Ben Thompson</div>
                  <div className="text-sm text-muted-foreground">Support Specialist</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                "The rubric feedback helped me fix my tone. Now I get repeat clients 
                and my response rate improved dramatically."
              </p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#CFFF00] text-[#CFFF00]" />
                ))}
              </div>
            </div>
            
            <div className="neon-card p-8 bg-card/50 backdrop-blur">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#9B59B6] to-[#FF6B6B] flex items-center justify-center text-xl font-bold text-gray-900">
                  A
                </div>
                <div>
                  <div className="font-semibold">Aisha Patel</div>
                  <div className="text-sm text-muted-foreground">Virtual Assistant</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                "It's like a quick portfolio checkpoint—without building a whole site. 
                I got my first data entry gig within a week!"
              </p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#CFFF00] text-[#CFFF00]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#CFFF00]/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to prove your skill?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Pick a module. Submit your work. Get your score—and your next gig. 
            Join thousands of freelancers who've already leveled up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleStart}
              className="btn-accent text-lg px-10 py-6"
            >
              Start Assessment
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Free to start. No credit card required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#CFFF00] flex items-center justify-center">
                <Zap className="w-5 h-5 text-gray-900" />
              </div>
              <span className="text-xl font-bold">SkillGrade</span>
            </div>
            
            <div className="flex gap-8 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Modules</a>
              <a href="#" className="hover:text-foreground transition-colors">Gig Board</a>
              <a href="#" className="hover:text-foreground transition-colors">FAQ</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            </div>
            
            <div className="text-sm text-muted-foreground">
              © 2026 SkillGrade. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
