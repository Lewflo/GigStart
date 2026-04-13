import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, Search, Lock, Unlock, CheckCircle,
  Clock, DollarSign, ArrowRight, Sparkles, Award,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { gigs } from '@/data/modules';
import { useSubmissions } from '@/hooks/useSubmissions';
import Navbar from '@/components/Navbar';

const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'copywriting', label: 'Copywriting' },
  { value: 'customer_support', label: 'Customer Support' },
  { value: 'data_entry', label: 'Data Entry' },
  { value: 'content_writing', label: 'Content Writing' },
  { value: 'social_media', label: 'Social Media' },
  { value: 'email_marketing', label: 'Email Marketing' },
  { value: 'research', label: 'Research' },
  { value: 'translation', label: 'Translation' },
  { value: 'graphic_design', label: 'Design' },
  { value: 'web_development', label: 'Development' },
];

const difficulties = [
  { value: 'all', label: 'All Difficulties' },
  { value: 'easy', label: 'Easy', color: 'bg-green-500/20 text-green-400' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-500/20 text-yellow-400' },
  { value: 'hard', label: 'Hard', color: 'bg-red-500/20 text-red-400' },
];

export default function GigBoard() {
  const navigate = useNavigate();
  const { hasPassedModule, getPassedModuleIds, getStats } = useSubmissions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const passedModuleIds = getPassedModuleIds();
  const stats = getStats();

  // Determine gig status based on passed modules
  const getGigStatus = (gig: typeof gigs[0]) => {
    const requiredPassed = gig.requiredModules.every(id => passedModuleIds.includes(id));
    return {
      isUnlocked: requiredPassed,
      requiredModules: gig.requiredModules
    };
  };

  // Filter and process gigs
  const processedGigs = gigs.map(gig => ({
    ...gig,
    ...getGigStatus(gig)
  })).filter(gig => {
    const matchesSearch = gig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gig.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || gig.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || gig.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const unlockedCount = processedGigs.filter(g => g.isUnlocked).length;
  const lockedCount = processedGigs.length - unlockedCount;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Gig Board</h1>
                <p className="text-muted-foreground">
                  Real freelance gigs from verified clients. Pass modules to unlock more opportunities.
                </p>
              </div>
              <div className="flex gap-3">
                <div className="neon-card bg-card/50 backdrop-blur px-4 py-2 flex items-center gap-2">
                  <Unlock className="w-5 h-5 text-green-400" />
                  <span className="font-bold">{unlockedCount}</span>
                  <span className="text-sm text-muted-foreground">Unlocked</span>
                </div>
                <div className="neon-card bg-card/50 backdrop-blur px-4 py-2 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-muted-foreground" />
                  <span className="font-bold">{lockedCount}</span>
                  <span className="text-sm text-muted-foreground">Locked</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress to More Gigs */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-[#CFFF00]" />
                <h2 className="font-semibold">Your Progress</h2>
              </div>
              <span className="text-sm text-muted-foreground">
                {stats.totalBadges} badges earned
              </span>
            </div>
            <Progress value={(stats.totalBadges / 5) * 100} className="h-3" />
            <p className="text-sm text-muted-foreground mt-3">
              Earn more badges to unlock premium gigs. Each badge unlocks 3+ new opportunities.
            </p>
          </div>

          {/* Filters */}
          <div className="neon-card bg-card/50 backdrop-blur p-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search gigs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-muted border border-border text-sm"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-muted border border-border text-sm"
                >
                  {difficulties.map(diff => (
                    <option key={diff.value} value={diff.value}>{diff.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Gigs Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {processedGigs.map((gig) => (
              <div 
                key={gig.id}
                className={`neon-card bg-card/50 backdrop-blur overflow-hidden transition-all ${
                  gig.isUnlocked 
                    ? 'hover:border-[#CFFF00]/50' 
                    : 'opacity-75'
                }`}
              >
                {/* Card Header */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        gig.isUnlocked 
                          ? 'bg-green-500/20' 
                          : 'bg-muted'
                      }`}>
                        {gig.isUnlocked ? (
                          <Briefcase className="w-5 h-5 text-green-400" />
                        ) : (
                          <Lock className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold">{gig.title}</h3>
                        <p className="text-sm text-muted-foreground">{gig.clientName}</p>
                      </div>
                    </div>
                    <Badge className={gig.isUnlocked 
                      ? 'bg-green-500/20 text-green-400 border-green-500/30'
                      : 'bg-muted text-muted-foreground'
                    }>
                      {gig.isUnlocked ? (
                        <>
                          <Unlock className="w-3 h-3 mr-1" />
                          Unlocked
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3 mr-1" />
                          Locked
                        </>
                      )}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {gig.description}
                  </p>

                  {/* Requirements */}
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2">Requirements:</p>
                    <div className="flex flex-wrap gap-1">
                      {gig.requirements.map((req, index) => (
                        <span 
                          key={index}
                          className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Gig Details */}
                  <div className="flex flex-wrap gap-4 text-sm mb-4">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      {gig.budget}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {gig.duration}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      gig.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                      gig.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {gig.difficulty}
                    </span>
                  </div>

                  {/* Required Modules */}
                  {!gig.isUnlocked && (
                    <div className="p-3 bg-muted/50 rounded-lg mb-4">
                      <p className="text-sm text-muted-foreground mb-2">
                        Complete these modules to unlock:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {gig.requiredModules.map((moduleId) => (
                          <Badge 
                            key={moduleId}
                            variant="secondary"
                            className={hasPassedModule(moduleId)
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-muted text-muted-foreground'
                            }
                          >
                            {hasPassedModule(moduleId) ? (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            ) : (
                              <Lock className="w-3 h-3 mr-1" />
                            )}
                            Module {moduleId.split('-')[1]}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <Button 
                    className="w-full"
                    disabled={!gig.isUnlocked}
                    variant={gig.isUnlocked ? 'default' : 'outline'}
                    onClick={() => {
                      if (gig.isUnlocked) {
                        toast.success('Application submitted! The client will contact you soon.');
                      }
                    }}
                  >
                    {gig.isUnlocked ? (
                      <>
                        Apply Now
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 w-4 h-4" />
                        Complete Required Modules
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {processedGigs.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No gigs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-12 neon-card bg-gradient-to-r from-primary/20 to-accent/20 p-8 text-center">
            <Sparkles className="w-12 h-12 text-[#CFFF00] mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Want More Gigs?</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Complete more skill assessments to unlock premium gigs with higher pay 
              and better clients.
            </p>
            <Button 
              onClick={() => navigate('/modules')}
              className="btn-accent"
            >
              <Award className="mr-2 w-4 h-4" />
              Take More Assessments
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
