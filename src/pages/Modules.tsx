import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Clock, Target, ArrowRight, Sparkles,
  BookOpen, TrendingUp, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { skillModules, getRandomModule } from '@/data/modules';
import { useSubmissions } from '@/hooks/useSubmissions';
import Navbar from '@/components/Navbar';

const categories = [
  { value: 'all', label: 'All Modules' },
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
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner', color: 'bg-green-500/20 text-green-400' },
  { value: 'intermediate', label: 'Intermediate', color: 'bg-yellow-500/20 text-yellow-400' },
  { value: 'advanced', label: 'Advanced', color: 'bg-red-500/20 text-red-400' },
];

export default function Modules() {
  const navigate = useNavigate();
  const { hasPassedModule, getBestSubmission } = useSubmissions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const randomModule = getRandomModule();

  // Filter modules
  const filteredModules = skillModules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || module.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || module.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  // Get module status
  const getModuleStatus = (moduleId: string) => {
    if (hasPassedModule(moduleId)) {
      const submission = getBestSubmission(moduleId);
      return {
        status: 'passed',
        score: submission?.score || 0,
        label: 'Passed',
        color: 'bg-green-500/20 text-green-400 border-green-500/30'
      };
    }
    return {
      status: 'available',
      score: null,
      label: 'Available',
      color: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Skill Modules</h1>
                <p className="text-muted-foreground">
                  Choose from {skillModules.length}+ modules to prove your skills and unlock gigs
                </p>
              </div>
              <Button 
                onClick={() => navigate(`/assessment/${randomModule.slug}`)}
                className="btn-accent"
              >
                <Sparkles className="mr-2 w-4 h-4" />
                Random Assessment
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="neon-card bg-card/50 backdrop-blur p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#CFFF00]/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-[#CFFF00]" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{skillModules.length}</div>
                  <div className="text-xs text-muted-foreground">Total Modules</div>
                </div>
              </div>
            </div>
            <div className="neon-card bg-card/50 backdrop-blur p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {skillModules.filter(m => m.difficulty === 'beginner').length}
                  </div>
                  <div className="text-xs text-muted-foreground">Beginner Friendly</div>
                </div>
              </div>
            </div>
            <div className="neon-card bg-card/50 backdrop-blur p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00D9FF]/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#00D9FF]" />
                </div>
                <div>
                  <div className="text-2xl font-bold">10-50</div>
                  <div className="text-xs text-muted-foreground">Minutes Each</div>
                </div>
              </div>
            </div>
            <div className="neon-card bg-card/50 backdrop-blur p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FF6B6B]/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#FF6B6B]" />
                </div>
                <div>
                  <div className="text-2xl font-bold">70-80%</div>
                  <div className="text-xs text-muted-foreground">Passing Score</div>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="neon-card bg-card/50 backdrop-blur p-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search modules..."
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

          {/* Modules Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => {
              const status = getModuleStatus(module.id);
              
              return (
                <div 
                  key={module.id}
                  className="neon-card bg-card/50 backdrop-blur overflow-hidden hover:border-[#CFFF00]/50 transition-all group"
                >
                  {/* Card Header */}
                  <div 
                    className="h-24 relative"
                    style={{ backgroundColor: `${module.color}20` }}
                  >
                    <div className="absolute inset-0 dot-grid opacity-30"></div>
                    <div className="absolute top-4 right-4">
                      <Badge className={status.color}>
                        {status.label}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden">
                        <img 
                          src={module.icon} 
                          alt={module.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{module.title}</h3>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {module.shortDescription}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {module.estimatedTime} min
                      </span>
                      <span className={`px-2 py-0.5 rounded-full ${
                        module.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                        module.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {module.difficulty}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        {module.passingScore}%
                      </span>
                    </div>

                    {status.status === 'passed' && (
                      <div className="mb-4 p-3 bg-green-500/10 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-green-400">Best Score</span>
                          <span className="text-lg font-bold text-green-400">
                            {status.score}%
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => navigate(`/modules/${module.slug}`)}
                      >
                        Details
                      </Button>
                      <Button 
                        className="btn-accent flex-1"
                        onClick={() => navigate(`/assessment/${module.slug}`)}
                      >
                        {status.status === 'passed' ? 'Retry' : 'Start'}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredModules.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No modules found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
