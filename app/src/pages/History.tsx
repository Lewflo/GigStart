import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Award, TrendingUp, Calendar,
  ArrowRight, BookOpen, CheckCircle, XCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSubmissions } from '@/hooks/useSubmissions';
import { getModuleById } from '@/data/modules';
import { getScoreColor } from '@/lib/grader';
import Navbar from '@/components/Navbar';

export default function History() {
  const navigate = useNavigate();
  const { submissions, getStats } = useSubmissions();
  const stats = getStats();

  // Sort submissions by date (newest first)
  const sortedSubmissions = [...submissions].sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );

  // Group by date
  const groupedSubmissions = sortedSubmissions.reduce((groups, sub) => {
    const date = new Date(sub.submittedAt).toLocaleDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(sub);
    return groups;
  }, {} as Record<string, typeof submissions>);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard')}
            className="mb-6"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Dashboard
          </Button>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Submission History</h1>
            <p className="text-muted-foreground">
              Track your progress and review past assessments
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#CFFF00]/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-[#CFFF00]" />
                </div>
                <span className="text-sm text-muted-foreground">Total</span>
              </div>
              <div className="text-3xl font-bold">{stats.totalSubmissions}</div>
            </div>

            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <span className="text-sm text-muted-foreground">Passed</span>
              </div>
              <div className="text-3xl font-bold">{stats.passedSubmissions}</div>
            </div>

            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#00D9FF]/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#00D9FF]" />
                </div>
                <span className="text-sm text-muted-foreground">Badges</span>
              </div>
              <div className="text-3xl font-bold">{stats.totalBadges}</div>
            </div>

            <div className="neon-card bg-card/50 backdrop-blur p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#9B59B6]/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#9B59B6]" />
                </div>
                <span className="text-sm text-muted-foreground">Avg Score</span>
              </div>
              <div className="text-3xl font-bold">{stats.averageScore}%</div>
            </div>
          </div>

          {/* Submissions List */}
          {sortedSubmissions.length > 0 ? (
            <div className="space-y-8">
              {Object.entries(groupedSubmissions).map(([date, subs]) => (
                <div key={date}>
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">
                      {date === new Date().toLocaleDateString() ? 'Today' : date}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    {subs.map((submission) => {
                      const module = submission.module || getModuleById(submission.moduleId);
                      const scoreColor = getScoreColor(submission.score);
                      
                      return (
                        <div 
                          key={submission.id}
                          className="neon-card bg-card/50 backdrop-blur p-5 hover:bg-card/70 transition-colors cursor-pointer"
                          onClick={() => navigate(`/results/${submission.id}`)}
                        >
                          <div className="flex items-center gap-4">
                            <div 
                              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                              style={{ backgroundColor: `${scoreColor}20` }}
                            >
                              <span 
                                className="text-xl font-bold"
                                style={{ color: scoreColor }}
                              >
                                {submission.score}
                              </span>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold truncate">
                                  {module?.title || 'Unknown Module'}
                                </h3>
                                <Badge className={submission.passed 
                                  ? 'bg-green-500/20 text-green-400' 
                                  : 'bg-red-500/20 text-red-400'
                                }>
                                  {submission.passed ? (
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                  ) : (
                                    <XCircle className="w-3 h-3 mr-1" />
                                  )}
                                  {submission.passed ? 'Passed' : 'Failed'}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {new Date(submission.submittedAt).toLocaleTimeString()}
                                </span>
                                <span>
                                  {Math.floor(submission.timeSpent / 60)}m {submission.timeSpent % 60}s
                                </span>
                              </div>
                            </div>
                            
                            <Button variant="ghost" size="sm">
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No submissions yet</h3>
              <p className="text-muted-foreground mb-6">
                Start taking assessments to see your history here
              </p>
              <Button 
                onClick={() => navigate('/modules')}
                className="btn-accent"
              >
                Browse Modules
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
