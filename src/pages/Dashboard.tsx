import { useNavigate } from 'react-router-dom';
import { 
  Award, Briefcase, TrendingUp, Clock, 
  ArrowRight, Star, Target, Flame, BookOpen,
  ChevronRight, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { useSubmissions } from '@/hooks/useSubmissions';
import { skillModules, getRandomModule } from '@/data/modules';
import Navbar from '@/components/Navbar';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { submissions, badges, getStats, hasPassedModule } = useSubmissions();

  const stats = getStats();
  const passedModuleIds = submissions
    .filter(s => s.passed)
    .map(s => s.moduleId)
    .filter((id, index, arr) => arr.indexOf(id) === index);
  
  const unlockedGigs = passedModuleIds.length * 3;
  const progressPercent = Math.min(100, (stats.passedSubmissions / 5) * 100);

  // Get recommended modules (not passed yet)
  const recommendedModules = skillModules
    .filter(m => !hasPassedModule(m.id))
    .slice(0, 3);

  // Get random module for quick start
  const randomModule = getRandomModule();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open_to_work':
        return { text: 'Open to Work', color: 'bg-green-500/20 text-green-400 border-green-500/30' };
      case 'open_to_collaborate':
        return { text: 'Open to Collaborate', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };
      case 'employed':
        return { text: 'Employed', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' };
      default:
        return { text: 'Not Looking', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' };
    }
  };

  const statusBadge = getStatusBadge(user?.profile?.status || 'open_to_work');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="neon-card bg-card/50 backdrop-blur p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold">
                      Welcome back, {user?.name?.split(' ')[0]}!
                    </h1>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusBadge.color}`}>
                      {statusBadge.text}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {user?.profile?.headline || 'Complete your profile to stand out to clients'}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => navigate('/profile-setup')}
                  >
                    Edit Profile
                  </Button>
                  <Button 
                    onClick={() => navigate(`/assessment/${randomModule.slug}`)}
                    className="btn-accent"
                  >
                    <Sparkles className="mr-2 w-4 h-4" />
                    Quick Assessment
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#CFFF00]/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-[#CFFF00]" />
                </div>
                <span className="text-sm text-muted-foreground">Assessments</span>
              </div>
              <div className="text-3xl font-bold">{stats.totalSubmissions}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {stats.passedSubmissions} passed
              </div>
            </div>

            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#00D9FF]/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#00D9FF]" />
                </div>
                <span className="text-sm text-muted-foreground">Badges</span>
              </div>
              <div className="text-3xl font-bold">{stats.totalBadges}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {skillModules.length - stats.totalBadges} more to collect
              </div>
            </div>

            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#FF6B6B]/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-[#FF6B6B]" />
                </div>
                <span className="text-sm text-muted-foreground">Gigs Unlocked</span>
              </div>
              <div className="text-3xl font-bold">{unlockedGigs}</div>
              <div className="text-xs text-muted-foreground mt-1">
                Based on your badges
              </div>
            </div>

            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#9B59B6]/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#9B59B6]" />
                </div>
                <span className="text-sm text-muted-foreground">Avg Score</span>
              </div>
              <div className="text-3xl font-bold">{stats.averageScore}%</div>
              <div className="text-xs text-muted-foreground mt-1">
                Across all attempts
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Progress Section */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-[#CFFF00]" />
                    <h2 className="text-lg font-semibold">Your Progress</h2>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {Math.round(progressPercent)}% to Pro
                  </span>
                </div>
                <Progress value={progressPercent} className="h-3" />
                <p className="text-sm text-muted-foreground mt-3">
                  Pass 5 modules to reach Pro status and unlock premium gigs.
                </p>
              </div>

              {/* Recommended Modules */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Recommended for You</h2>
                  <Button 
                    variant="ghost" 
                    onClick={() => navigate('/modules')}
                    className="text-[#CFFF00]"
                  >
                    View All
                    <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  {recommendedModules.length > 0 ? (
                    recommendedModules.map((module) => (
                      <div 
                        key={module.id}
                        className="neon-card bg-card/30 backdrop-blur p-5 hover:bg-card/50 transition-colors cursor-pointer"
                        onClick={() => navigate(`/modules/${module.slug}`)}
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                            <img 
                              src={module.icon} 
                              alt={module.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold truncate">{module.title}</h3>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                module.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                                module.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {module.difficulty}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                              {module.shortDescription}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {module.estimatedTime} min
                              </span>
                              <span className="flex items-center gap-1">
                                <Target className="w-3 h-3" />
                                Pass: {module.passingScore}%
                              </span>
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            className="btn-accent flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/assessment/${module.slug}`);
                            }}
                          >
                            Start
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Award className="w-12 h-12 text-[#CFFF00] mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Amazing!</h3>
                      <p className="text-muted-foreground">
                        You've passed all available modules. Check back soon for new content!
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
                {submissions.length > 0 ? (
                  <div className="space-y-4">
                    {submissions.slice(-5).reverse().map((sub) => (
                      <div 
                        key={sub.id}
                        className="flex items-center gap-4 p-4 bg-card/30 backdrop-blur rounded-xl"
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          sub.passed ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                          {sub.passed ? (
                            <Award className="w-5 h-5 text-green-400" />
                          ) : (
                            <Clock className="w-5 h-5 text-red-400" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{sub.module?.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(sub.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`text-lg font-bold ${
                            sub.score >= 80 ? 'text-[#CFFF00]' :
                            sub.score >= 60 ? 'text-yellow-400' :
                            'text-red-400'
                          }`}>
                            {sub.score}%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {sub.passed ? 'Passed' : 'Try Again'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No submissions yet</p>
                    <Button 
                      onClick={() => navigate('/modules')} 
                      className="btn-accent mt-4"
                    >
                      Start Your First Assessment
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Streak Card */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Flame className="w-5 h-5 text-orange-400" />
                  <h2 className="text-lg font-semibold">Your Streak</h2>
                </div>
                <div className="text-center py-4">
                  <div className="text-5xl font-bold text-orange-400 mb-2">
                    {submissions.length > 0 ? '3' : '0'}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {submissions.length > 0 
                      ? 'Day streak! Keep it up!' 
                      : 'Start assessing to build your streak'}
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-[#CFFF00]" />
                    <h2 className="text-lg font-semibold">Your Badges</h2>
                  </div>
                </div>
                {badges.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {badges.map((badge) => (
                      <div 
                        key={badge.id}
                        className="aspect-square rounded-xl flex flex-col items-center justify-center p-2 overflow-hidden"
                        title={badge.moduleTitle}
                      >
                        <img 
                          src={badge.icon} 
                          alt={badge.moduleTitle}
                          className="w-10 h-10 object-cover rounded-lg mb-1"
                        />
                        <span className="text-xs text-center line-clamp-1">{badge.score}%</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground">
                      No badges yet. Pass a module to earn your first!
                    </p>
                  </div>
                )}
              </div>

              {/* Quick Links */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
                <div className="space-y-2">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between"
                    onClick={() => navigate('/modules')}
                  >
                    Browse Modules
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between"
                    onClick={() => navigate('/gigs')}
                  >
                    View Gig Board
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between"
                    onClick={() => navigate('/history')}
                  >
                    Submission History
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between"
                    onClick={() => navigate('/settings')}
                  >
                    Settings
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
