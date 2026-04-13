import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, AlertCircle, Send, RotateCcw,
  CheckCircle, Timer, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { getModuleBySlug, getRandomTaskVariation } from '@/data/modules';
import { useSubmissions } from '@/hooks/useSubmissions';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';

export default function Assessment() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const module = getModuleBySlug(slug || '');
  const { addSubmission } = useSubmissions();
  
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [taskVariation, setTaskVariation] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize assessment
  useEffect(() => {
    if (module) {
      setTaskVariation(getRandomTaskVariation(module));
      setTimeLeft(module.estimatedTime * 60); // Convert to seconds
      setStartTime(new Date());
    }
  }, [module]);

  // Timer
  useEffect(() => {
    if (timeLeft > 0 && !isSubmitting) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [timeLeft, isSubmitting]);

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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    if (!answer.trim()) {
      toast.error('Please provide an answer before submitting');
      return;
    }

    setIsSubmitting(true);
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const timeSpent = startTime 
      ? Math.floor((new Date().getTime() - startTime.getTime()) / 1000)
      : 0;

    // Simulate grading delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const submission = addSubmission(module, answer, timeSpent);
    
    toast.success(submission.passed ? 'Congratulations! You passed!' : 'Assessment completed');
    navigate(`/results/${submission.id}`);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to start over? Your current progress will be lost.')) {
      setAnswer('');
      setTaskVariation(getRandomTaskVariation(module));
      setTimeLeft(module.estimatedTime * 60);
      setStartTime(new Date());
    }
  };

  const progressPercent = ((module.estimatedTime * 60 - timeLeft) / (module.estimatedTime * 60)) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/modules')}
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Exit
              </Button>
              <div>
                <h1 className="text-xl font-bold">{module.title}</h1>
                <p className="text-sm text-muted-foreground">Assessment</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted">
                <Timer className="w-5 h-5 text-[#CFFF00]" />
                <span className={`font-mono text-lg font-bold ${
                  timeLeft < 60 ? 'text-red-400' : 'text-[#CFFF00]'
                }`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <Progress value={progressPercent} className="h-2 mb-8" />

          {/* Task Card */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${module.color}30` }}
              >
                <Sparkles className="w-5 h-5" style={{ color: module.color }} />
              </div>
              <div>
                <h2 className="font-semibold">Your Task</h2>
                <p className="text-sm text-muted-foreground">
                  Complete the following assignment
                </p>
              </div>
            </div>
            
            <div className="bg-muted/50 rounded-xl p-5 mb-4">
              <p className="text-lg leading-relaxed">{taskVariation || module.taskPrompt}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-accent/20 text-[#CFFF00]">
                <Clock className="w-3 h-3 mr-1" />
                {module.estimatedTime} min
              </Badge>
              <Badge variant="secondary" className="bg-accent/20 text-[#CFFF00]">
                Pass: {module.passingScore}%
              </Badge>
              <Badge variant="secondary" className={`${
                module.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                module.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {module.difficulty}
              </Badge>
            </div>
          </div>

          {/* Instructions */}
          <Alert className="mb-6 border-[#CFFF00]/30 bg-[#CFFF00]/5">
            <CheckCircle className="w-4 h-4 text-[#CFFF00]" />
            <AlertDescription>
              Follow the instructions carefully. Your work will be graded on clarity, 
              completeness, and adherence to requirements.
            </AlertDescription>
          </Alert>

          {/* Instructions List */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#CFFF00]" />
              Instructions & Requirements
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Instructions:</h4>
                <ul className="space-y-2">
                  {module.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-accent/20 text-[#CFFF00] flex items-center justify-center text-xs flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Constraints:</h4>
                <ul className="space-y-2">
                  {module.constraints.map((constraint, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-[#FF6B6B]">•</span>
                      <span className="text-muted-foreground">{constraint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Answer Input */}
          <div className="neon-card bg-card/50 backdrop-blur p-6">
            <h3 className="font-semibold mb-4">Your Answer</h3>
            <Textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={12}
              className="mb-4 resize-none"
            />
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {answer.split(/\s+/).filter(w => w.length > 0).length} words
              </div>
              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting || !answer.trim()}
                className="btn-accent"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                    Grading...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit for Grading
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
