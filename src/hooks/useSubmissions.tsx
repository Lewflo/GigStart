import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Submission, SkillModule, Badge } from '@/types';
import { gradeSubmission } from '@/lib/grader';
import { useAuth } from './useAuth';

interface SubmissionsContextType {
  submissions: Submission[];
  badges: Badge[];
  addSubmission: (module: SkillModule, answerText: string, timeSpent: number) => Submission;
  getSubmissionsByModule: (moduleId: string) => Submission[];
  getBestSubmission: (moduleId: string) => Submission | undefined;
  hasPassedModule: (moduleId: string) => boolean;
  getPassedModuleIds: () => string[];
  getStats: () => {
    totalSubmissions: number;
    passedSubmissions: number;
    averageScore: number;
    totalBadges: number;
  };
}

const SubmissionsContext = createContext<SubmissionsContextType | undefined>(undefined);

const STORAGE_KEY = 'skillgrade-submissions';
const BADGES_KEY = 'skillgrade-badges';

export function SubmissionsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);

  // Load submissions for current user
  useEffect(() => {
    if (!user) {
      setSubmissions([]);
      setBadges([]);
      return;
    }

    const storedSubmissions = localStorage.getItem(`${STORAGE_KEY}-${user.id}`);
    if (storedSubmissions) {
      const parsed = JSON.parse(storedSubmissions);
      setSubmissions(parsed.map((s: any) => ({
        ...s,
        submittedAt: new Date(s.submittedAt)
      })));
    }

    const storedBadges = localStorage.getItem(`${BADGES_KEY}-${user.id}`);
    if (storedBadges) {
      const parsed = JSON.parse(storedBadges);
      setBadges(parsed.map((b: any) => ({
        ...b,
        earnedAt: new Date(b.earnedAt)
      })));
    }
  }, [user]);

  const saveSubmissions = (subs: Submission[]) => {
    if (!user) return;
    setSubmissions(subs);
    localStorage.setItem(`${STORAGE_KEY}-${user.id}`, JSON.stringify(subs));
  };

  const saveBadges = (newBadges: Badge[]) => {
    if (!user) return;
    setBadges(newBadges);
    localStorage.setItem(`${BADGES_KEY}-${user.id}`, JSON.stringify(newBadges));
  };

  const addSubmission = (module: SkillModule, answerText: string, timeSpent: number): Submission => {
    const result = gradeSubmission(answerText, module, timeSpent);
    
    const submission: Submission = {
      id: `sub-${Date.now()}`,
      userId: user?.id || 'anonymous',
      moduleId: module.id,
      module,
      answerText,
      score: result.score,
      passed: result.passed,
      criteriaScores: result.criteriaScores,
      feedback: result.feedback,
      submittedAt: new Date(),
      timeSpent
    };

    const updatedSubmissions = [...submissions, submission];
    saveSubmissions(updatedSubmissions);

    // Award badge if passed
    if (result.passed && !badges.some(b => b.moduleId === module.id)) {
      const newBadge: Badge = {
        id: `badge-${Date.now()}`,
        userId: user?.id || 'anonymous',
        moduleId: module.id,
        moduleTitle: module.title,
        earnedAt: new Date(),
        score: result.score,
        icon: module.icon,
        color: module.color
      };
      saveBadges([...badges, newBadge]);
    }

    return submission;
  };

  const getSubmissionsByModule = (moduleId: string): Submission[] => {
    return submissions.filter(s => s.moduleId === moduleId);
  };

  const getBestSubmission = (moduleId: string): Submission | undefined => {
    const moduleSubmissions = submissions.filter(s => s.moduleId === moduleId);
    if (moduleSubmissions.length === 0) return undefined;
    return moduleSubmissions.reduce((best, current) => 
      current.score > best.score ? current : best
    );
  };

  const hasPassedModule = (moduleId: string): boolean => {
    return submissions.some(s => s.moduleId === moduleId && s.passed);
  };

  const getPassedModuleIds = (): string[] => {
    return submissions
      .filter(s => s.passed)
      .map(s => s.moduleId)
      .filter((id, index, arr) => arr.indexOf(id) === index);
  };

  const getStats = () => {
    const totalSubmissions = submissions.length;
    const passedSubmissions = submissions.filter(s => s.passed).length;
    const averageScore = totalSubmissions > 0
      ? Math.round(submissions.reduce((sum, s) => sum + s.score, 0) / totalSubmissions)
      : 0;
    const totalBadges = badges.length;

    return {
      totalSubmissions,
      passedSubmissions,
      averageScore,
      totalBadges
    };
  };

  return (
    <SubmissionsContext.Provider value={{
      submissions,
      badges,
      addSubmission,
      getSubmissionsByModule,
      getBestSubmission,
      hasPassedModule,
      getPassedModuleIds,
      getStats
    }}>
      {children}
    </SubmissionsContext.Provider>
  );
}

export function useSubmissions() {
  const context = useContext(SubmissionsContext);
  if (context === undefined) {
    throw new Error('useSubmissions must be used within a SubmissionsProvider');
  }
  return context;
}
