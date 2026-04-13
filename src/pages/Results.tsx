import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, CheckCircle, XCircle, Award, ArrowRight, 
  RotateCcw, TrendingUp, Lightbulb, Target, Sparkles,
  Briefcase, BookOpen, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useSubmissions } from '@/hooks/useSubmissions';
import { getModuleById } from '@/data/modules';
import { getGradeLabel, getScoreColor } from '@/lib/grader';
import Navbar from '@/components/Navbar';

export default function Results() {
  const { submissionId } = useParams<{ submissionId: string }>();
  const navigate = useNavigate();
  const { submissions } = useSubmissions();
  
  const submission = submissions.find(s => s.id === submissionId);
  const module = submission?.module || (submission && getModuleById(submission.moduleId));

  if (!submission || !module) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Results Not Found</h1>
            <Button onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Dashboard
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const scoreColor = getScoreColor(submission.score);
  const gradeLabel = getGradeLabel(submission.score);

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

          {/* Result Header */}
          <div className="neon-card bg-card/50 backdrop-blur overflow-hidden mb-8">
            <div 
              className="h-32 relative"
              style={{ 
                background: submission.passed 
                  ? 'linear-gradient(135deg, rgba(207, 255, 0, 0.2), rgba(0, 217, 255, 0.2))'
                  : 'linear-gradient(135deg, rgba(255, 107, 107, 0.2), rgba(231, 76, 60, 0.2))'
              }}
            >
              <div className="absolute inset-0 dot-grid opacity-30"></div>
              <div className="absolute top-4 right-4">
                {submission.passed ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-4 py-2 text-base">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    PASSED
                  </Badge>
                ) : (
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30 px-4 py-2 text-base">
                    <XCircle className="w-5 h-5 mr-2" />
                    NEEDS IMPROVEMENT
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="px-6 pb-6">
              <div className="flex flex-col md:flex-row md:items-end -mt-12 mb-4">
                <div 
                  className="w-24 h-24 rounded-full border-4 border-background flex items-center justify-center"
                  style={{ backgroundColor: scoreColor + '30' }}
                >
                  <span 
                    className="text-4xl font-bold"
                    style={{ color: scoreColor }}
                  >
                    {submission.score}
                  </span>
                </div>
                <div className="mt-4 md:mt-0 md:ml-4 md:mb-2">
                  <h1 className="text-2xl font-bold">{module.title}</h1>
                  <p className="text-muted-foreground">
                    {gradeLabel} • {new Date(submission.submittedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Score Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Your Score</span>
                  <span className="font-medium">Passing: {module.passingScore}%</span>
                </div>
                <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="absolute h-full rounded-full transition-all duration-1000"
                    style={{ 
                      width: `${submission.score}%`,
                      backgroundColor: scoreColor
                    }}
                  />
                  <div 
                    className="absolute h-full w-0.5 bg-white/50"
                    style={{ left: `${module.passingScore}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                {!submission.passed && (
                  <Button 
                    onClick={() => navigate(`/assessment/${module.slug}`)}
                    className="btn-accent"
                  >
                    <RotateCcw className="mr-2 w-4 h-4" />
                    Try Again
                  </Button>
                )}
                <Button 
                  variant="outline"
                  onClick={() => navigate('/modules')}
                >
                  <BookOpen className="mr-2 w-4 h-4" />
                  More Modules
                </Button>
                {submission.passed && (
                  <Button 
                    variant="outline"
                    onClick={() => navigate('/gigs')}
                  >
                    <Briefcase className="mr-2 w-4 h-4" />
                    View Gigs
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Feedback Summary */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#CFFF00]" />
              Feedback Summary
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {submission.feedback.summary}
            </p>
          </div>

          {/* Criteria Breakdown */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#CFFF00]" />
              Criteria Breakdown
            </h2>
            
            <div className="space-y-4">
              {submission.criteriaScores.map((criteria) => (
                <div key={criteria.criterionId} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{criteria.criterionName}</span>
                    <div className="flex items-center gap-2">
                      <span 
                        className="font-bold"
                        style={{ 
                          color: (criteria.score / criteria.maxPoints) >= 0.8 
                            ? '#CFFF00' 
                            : (criteria.score / criteria.maxPoints) >= 0.6 
                              ? '#F39C12' 
                              : '#E74C3C'
                        }}
                      >
                        {criteria.score}
                      </span>
                      <span className="text-muted-foreground">/ {criteria.maxPoints}</span>
                    </div>
                  </div>
                  <Progress 
                    value={(criteria.score / criteria.maxPoints) * 100} 
                    className="h-2"
                  />
                  <p className="text-sm text-muted-foreground">
                    {criteria.feedback}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="neon-card bg-card/50 backdrop-blur p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Strengths
              </h2>
              <ul className="space-y-3">
                {submission.feedback.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="neon-card bg-card/50 backdrop-blur p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                Areas for Improvement
              </h2>
              <ul className="space-y-3">
                {submission.feedback.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-yellow-400/20 text-yellow-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-muted-foreground text-sm">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Suggestions */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mt-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#CFFF00]" />
              Detailed Suggestions
            </h2>
            <ul className="space-y-3">
              {submission.feedback.detailedSuggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-[#CFFF00]/20 text-[#CFFF00] flex items-center justify-center text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-muted-foreground">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Next Steps */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mt-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-[#CFFF00]" />
              Next Steps
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {submission.feedback.nextSteps.map((step, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-accent/20 text-[#CFFF00] flex items-center justify-center text-sm mb-2">
                    {index + 1}
                  </div>
                  <p className="text-sm text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            {!submission.passed ? (
              <Button 
                onClick={() => navigate(`/assessment/${module.slug}`)}
                className="btn-accent"
              >
                <RotateCcw className="mr-2 w-4 h-4" />
                Retry Assessment
              </Button>
            ) : (
              <Button 
                onClick={() => navigate('/gigs')}
                className="btn-accent"
              >
                <Briefcase className="mr-2 w-4 h-4" />
                Browse Available Gigs
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            )}
            <Button 
              variant="outline"
              onClick={() => navigate('/modules')}
            >
              <BookOpen className="mr-2 w-4 h-4" />
              Explore More Modules
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
