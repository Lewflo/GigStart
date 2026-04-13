import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Target, BookOpen, CheckCircle, 
  AlertCircle, ArrowRight, Sparkles, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getModuleBySlug } from '@/data/modules';
import { useSubmissions } from '@/hooks/useSubmissions';
import Navbar from '@/components/Navbar';

export default function ModuleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const module = getModuleBySlug(slug || '');
  const { hasPassedModule, getBestSubmission, getSubmissionsByModule } = useSubmissions();

  if (!module) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Module Not Found</h1>
            <Button onClick={() => navigate('/modules')}>
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Modules
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const isPassed = hasPassedModule(module.id);
  const bestSubmission = getBestSubmission(module.id);
  const allSubmissions = getSubmissionsByModule(module.id);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate('/modules')}
            className="mb-6"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Modules
          </Button>

          {/* Header Card */}
          <div className="neon-card bg-card/50 backdrop-blur overflow-hidden mb-8">
            <div 
              className="h-32 relative"
              style={{ backgroundColor: `${module.color}30` }}
            >
              <div className="absolute inset-0 dot-grid opacity-30"></div>
              <div className="absolute top-4 right-4">
                {isPassed ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-3 py-1">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Passed
                  </Badge>
                ) : (
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-3 py-1">
                    <Sparkles className="w-4 h-4 mr-1" />
                    Available
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="px-6 pb-6">
              <div className="flex flex-col md:flex-row md:items-end -mt-10 mb-4">
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl border-4 border-background"
                  style={{ backgroundColor: module.color }}
                >
                  {module.icon}
                </div>
                <div className="mt-4 md:mt-0 md:ml-4 md:mb-1 flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold">{module.title}</h1>
                </div>
                <div className="mt-4 md:mt-0 md:mb-1">
                  <Button 
                    onClick={() => navigate(`/assessment/${module.slug}`)}
                    className="btn-accent"
                  >
                    {isPassed ? 'Retake Assessment' : 'Start Assessment'}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {module.estimatedTime} minutes
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  module.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                  module.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {module.difficulty}
                </span>
                <span className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  Passing score: {module.passingScore}%
                </span>
                {isPassed && bestSubmission && (
                  <span className="flex items-center gap-1 text-green-400">
                    <Award className="w-4 h-4" />
                    Your best: {bestSubmission.score}%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="rubric">Rubric</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Description */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#CFFF00]" />
                  About This Module
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {module.description}
                </p>
              </div>

              {/* Instructions */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#CFFF00]" />
                  Instructions
                </h2>
                <ul className="space-y-3">
                  {module.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-accent/20 text-[#CFFF00] flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Constraints */}
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#FF6B6B]" />
                  Constraints
                </h2>
                <ul className="space-y-2">
                  {module.constraints.map((constraint, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-[#FF6B6B]">•</span>
                      {constraint}
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="rubric" className="space-y-6">
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <h2 className="text-lg font-semibold mb-2">Grading Rubric</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Your submission will be graded on the following criteria. 
                  You need {module.passingScore}% to pass.
                </p>

                <div className="space-y-6">
                  {module.rubric.criteria.map((criterion) => (
                    <div key={criterion.id} className="border border-border/50 rounded-xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{criterion.name}</h3>
                        <Badge variant="secondary" className="bg-accent/20 text-[#CFFF00]">
                          {criterion.maxPoints} points
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        {criterion.description}
                      </p>
                      
                      <div className="space-y-2">
                        {criterion.checkpoints.map((checkpoint) => (
                          <div 
                            key={checkpoint.id}
                            className="flex items-center justify-between text-sm"
                          >
                            <span className="text-muted-foreground">
                              {checkpoint.description}
                            </span>
                            <span className="text-[#CFFF00] font-medium">
                              +{checkpoint.points}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Total Points</span>
                    <span className="text-xl font-bold text-[#CFFF00]">
                      {module.rubric.totalPoints}
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <div className="neon-card bg-card/50 backdrop-blur p-6">
                <h2 className="text-lg font-semibold mb-4">Your Submissions</h2>
                
                {allSubmissions.length > 0 ? (
                  <div className="space-y-4">
                    {allSubmissions.slice().reverse().map((submission, index) => (
                      <div 
                        key={submission.id}
                        className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl"
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          submission.passed ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                          <span className={`text-lg font-bold ${
                            submission.passed ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {submission.score}%
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">
                            Attempt #{allSubmissions.length - index}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(submission.submittedAt).toLocaleDateString()} at{' '}
                            {new Date(submission.submittedAt).toLocaleTimeString()}
                          </p>
                        </div>
                        <Badge className={submission.passed ? 
                          'bg-green-500/20 text-green-400' : 
                          'bg-red-500/20 text-red-400'
                        }>
                          {submission.passed ? 'Passed' : 'Failed'}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => navigate(`/results/${submission.id}`)}
                        >
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No submissions yet</p>
                    <Button 
                      onClick={() => navigate(`/assessment/${module.slug}`)}
                      className="btn-accent mt-4"
                    >
                      Start Your First Attempt
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
