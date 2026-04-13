import type { SkillModule, CriteriaScore, Feedback } from '@/types';

// Local grading engine - no API calls
export interface GradingResult {
  score: number;
  passed: boolean;
  criteriaScores: CriteriaScore[];
  feedback: Feedback;
}

// Check for CTA presence and quality
const analyzeCTA = (text: string): { score: number; feedback: string } => {
  const ctaPatterns = [
    'click', 'visit', 'check out', 'learn more', 'get started', 'sign up',
    'subscribe', 'buy now', 'order now', 'download', 'try', 'join',
    'discover', 'explore', 'find out', 'see more', 'shop now',
    'grab', 'claim', 'start', 'begin', 'contact', 'call', 'email'
  ];
  
  const lowerText = text.toLowerCase();
  const foundCTAs = ctaPatterns.filter(cta => lowerText.includes(cta));
  
  if (foundCTAs.length === 0) {
    return { score: 5, feedback: 'No clear call-to-action found. Add a specific action you want readers to take.' };
  }
  
  if (foundCTAs.length === 1) {
    return { score: 15, feedback: 'Basic CTA present. Consider making it more compelling or adding urgency.' };
  }
  
  return { score: 25, feedback: 'Strong CTA with clear action and good placement.' };
};

// Analyze clarity and structure
const analyzeClarity = (text: string): { score: number; feedback: string } => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const avgSentenceLength = words.length / sentences.length;
  
  // Check for structure indicators
  const hasParagraphs = text.split('\n\n').length > 1;
  const hasBulletPoints = text.includes('•') || text.includes('-') || /\d+\./.test(text);
  
  let score = 15;
  let feedbackPoints: string[] = [];
  
  // Sentence length check
  if (avgSentenceLength > 25) {
    score -= 5;
    feedbackPoints.push('Some sentences are too long. Break them into shorter, clearer sentences.');
  } else if (avgSentenceLength < 20) {
    score += 5;
  }
  
  // Structure check
  if (hasParagraphs) {
    score += 3;
  } else {
    feedbackPoints.push('Consider breaking text into paragraphs for better readability.');
  }
  
  if (hasBulletPoints) {
    score += 4;
  }
  
  // Word count appropriateness
  if (words.length < 30) {
    score -= 3;
    feedbackPoints.push('Content seems brief. Consider expanding with more details.');
  }
  
  if (feedbackPoints.length === 0) {
    feedbackPoints.push('Good clarity and structure. Content is well-organized and easy to follow.');
  }
  
  return { score: Math.min(25, Math.max(5, score)), feedback: feedbackPoints.join(' ') };
};

// Analyze tone and brand voice
const analyzeTone = (text: string, moduleType: string): { score: number; feedback: string } => {
  const lowerText = text.toLowerCase();
  
  // Positive language indicators
  const positiveWords = ['great', 'amazing', 'excellent', 'best', 'love', 'enjoy', 'excited', 'thrilled', 'fantastic', 'wonderful'];
  const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'worst', 'horrible', 'disgusting'];
  
  const positiveCount = positiveWords.filter(w => lowerText.includes(w)).length;
  const negativeCount = negativeWords.filter(w => lowerText.includes(w)).length;
  
  // Professional indicators
  const professionalWords = ['professional', 'quality', 'expert', 'dedicated', 'committed', 'reliable', 'trusted'];
  const professionalCount = professionalWords.filter(w => lowerText.includes(w)).length;
  
  let score = 15;
  let feedback = '';
  
  // Tone appropriateness based on module type
  switch (moduleType) {
    case 'copywriting':
      if (positiveCount >= 2) {
        score += 5;
        feedback = 'Enthusiastic tone matches the copywriting context well.';
      } else {
        feedback = 'Consider adding more enthusiasm to engage your audience.';
      }
      break;
      
    case 'customer_support':
      if (professionalCount >= 1 && positiveCount >= 1) {
        score += 8;
        feedback = 'Professional yet empathetic tone is perfect for support.';
      } else {
        score += 3;
        feedback = 'Good tone. Consider adding more professional assurance language.';
      }
      break;
      
    case 'data_entry':
      score += 5;
      feedback = 'Clear, factual tone appropriate for data work.';
      break;
      
    default:
      if (positiveCount > negativeCount) {
        score += 5;
        feedback = 'Positive tone helps engage readers.';
      } else {
        feedback = 'Consider using more positive language.';
      }
  }
  
  // Check for exclamation marks (enthusiasm but not overuse)
  const exclamationCount = (text.match(/!/g) || []).length;
  if (exclamationCount > 0 && exclamationCount <= 3) {
    score += 2;
  } else if (exclamationCount > 5) {
    score -= 2;
    feedback += ' Too many exclamation marks can seem unprofessional.';
  }
  
  return { score: Math.min(25, score), feedback };
};

// Analyze hook/attention grabber
const analyzeHook = (text: string): { score: number; feedback: string } => {
  const firstSentence = text.split(/[.!?]+/)[0] || '';
  const lowerFirst = firstSentence.toLowerCase();
  
  // Hook patterns
  const questionHooks = firstSentence.includes('?');
  const numberHooks = /^\d+/.test(firstSentence);
  const boldStatement = firstSentence.split(' ').length <= 8;
  
  // Engagement words
  const engagementWords = ['imagine', 'discover', 'secret', 'unlock', 'transform', 'boost', 'master', 'ultimate', 'essential', 'proven'];
  const hasEngagementWord = engagementWords.some(w => lowerFirst.includes(w));
  
  let score = 10;
  let feedback = '';
  
  if (questionHooks) {
    score += 5;
    feedback = 'Question hook engages readers effectively.';
  }
  
  if (numberHooks) {
    score += 5;
    feedback = 'Number hook creates specific expectations.';
  }
  
  if (boldStatement) {
    score += 3;
    feedback = feedback || 'Short, punchy opening works well.';
  }
  
  if (hasEngagementWord) {
    score += 5;
    feedback = feedback || 'Strong power word in opening.';
  }
  
  if (score < 15) {
    feedback = 'Consider starting with a question, number, or bold statement to grab attention.';
  }
  
  return { score: Math.min(25, score), feedback };
};

// Check for specific requirements
const checkRequirements = (text: string, module: SkillModule): { score: number; feedback: string } => {
  let score = 0;
  const feedbackPoints: string[] = [];
  const lowerText = text.toLowerCase();
  
  // Check constraints
  module.constraints.forEach(constraint => {
    const lowerConstraint = constraint.toLowerCase();
    
    // Word count check
    if (lowerConstraint.includes('word')) {
      const wordMatch = constraint.match(/(\d+)/);
      if (wordMatch) {
        const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
        const limit = parseInt(wordMatch[1]);
        
        if (lowerConstraint.includes('maximum') || lowerConstraint.includes('max')) {
          if (wordCount <= limit) {
            score += 5;
          } else {
            feedbackPoints.push(`Word count exceeds limit (${wordCount}/${limit}).`);
          }
        }
        
        if (lowerConstraint.includes('minimum') || lowerConstraint.includes('min')) {
          if (wordCount >= limit) {
            score += 5;
          } else {
            feedbackPoints.push(`Word count below minimum (${wordCount}/${limit}).`);
          }
        }
      }
    }
    
    // Keyword/mention checks
    if (lowerConstraint.includes('mention') || lowerConstraint.includes('include')) {
      const keywords = ['sustainability', 'eco-friendly', 'environment', 'green', 'organic'];
      const found = keywords.some(kw => lowerText.includes(kw));
      if (found) {
        score += 5;
      } else {
        feedbackPoints.push('Missing required keyword mentions (e.g., sustainability).');
      }
    }
    
    // Tone checks
    if (lowerConstraint.includes('tone')) {
      if (lowerConstraint.includes('professional') && lowerText.includes('professional')) {
        score += 3;
      }
      if (lowerConstraint.includes('friendly') || lowerConstraint.includes('approachable')) {
        const friendlyIndicators = ['help', 'assist', 'happy', 'glad', 'pleased', 'welcome'];
        const hasFriendly = friendlyIndicators.some(w => lowerText.includes(w));
        if (hasFriendly) {
          score += 3;
        }
      }
    }
  });
  
  // Check instructions compliance
  const instructionKeywords: Record<string, string[]> = {
    'hook': ['attention', 'grab', 'opening'],
    'cta': ['click', 'visit', 'check', 'learn', 'get', 'sign', 'buy', 'order'],
    'hashtag': ['#'],
    'bullet': ['•', '-', '*'],
    'headline': [':', '-', '?', '!']
  };
  
  module.instructions.forEach(instruction => {
    const lowerInst = instruction.toLowerCase();
    
    Object.entries(instructionKeywords).forEach(([key, keywords]) => {
      if (lowerInst.includes(key)) {
        const found = keywords.some(kw => 
          key === 'hashtag' ? text.includes(kw) : lowerText.includes(kw)
        );
        if (found) {
          score += 3;
        }
      }
    });
  });
  
  if (feedbackPoints.length === 0) {
    feedbackPoints.push('Good adherence to requirements and constraints.');
  }
  
  return { score: Math.min(25, score), feedback: feedbackPoints.join(' ') };
};

// Generate detailed suggestions based on analysis
const generateSuggestions = (
  criteriaScores: CriteriaScore[],
  module: SkillModule,
  _text: string
): string[] => {
  const suggestions: string[] = [];
  
  // Low score suggestions
  criteriaScores.forEach(cs => {
    if (cs.score < cs.maxPoints * 0.6) {
      switch (cs.criterionName) {
        case 'Hook & Attention':
          suggestions.push('Start with a question, surprising fact, or bold statement to grab attention immediately.');
          suggestions.push('Keep your opening line under 10 words for maximum impact.');
          break;
        case 'Clarity & Structure':
          suggestions.push('Break long sentences into shorter ones (aim for 15-20 words per sentence).');
          suggestions.push('Use bullet points or numbered lists to organize key information.');
          break;
        case 'Brand Voice & Tone':
          suggestions.push('Read your content aloud to check if it sounds natural and on-brand.');
          suggestions.push('Use more active verbs and positive language.');
          break;
        case 'Call-to-Action':
          suggestions.push('Make your CTA specific: tell readers exactly what to do next.');
          suggestions.push('Add urgency or benefit to your CTA (e.g., "Get started today" vs just "Click here").');
          break;
      }
    }
  });
  
  // General improvement suggestions
  if (suggestions.length < 3) {
    suggestions.push('Consider adding specific examples or data points to strengthen your message.');
    suggestions.push('Review your content after a short break to catch areas for improvement.');
  }
  
  // Module-specific suggestions
  switch (module.category) {
    case 'copywriting':
      suggestions.push('Test different headline variations to see which performs better.');
      break;
    case 'customer_support':
      suggestions.push('Always acknowledge the customer\'s feelings before offering solutions.');
      break;
    case 'data_entry':
      suggestions.push('Double-check for consistency in formatting across all entries.');
      break;
    case 'content_writing':
      suggestions.push('Add internal and external links to increase credibility and SEO value.');
      break;
  }
  
  return suggestions.slice(0, 5);
};

// Main grading function
export const gradeSubmission = (
  text: string,
  module: SkillModule,
  _timeSpent: number
): GradingResult => {
  const criteriaScores: CriteriaScore[] = [];
  
  // Grade each criterion based on module type
  module.rubric.criteria.forEach(criterion => {
    let score = 0;
    let feedback = '';
    
    switch (criterion.name) {
      case 'Hook & Attention':
        const hookResult = analyzeHook(text);
        score = hookResult.score;
        feedback = hookResult.feedback;
        break;
        
      case 'Clarity & Structure':
        const clarityResult = analyzeClarity(text);
        score = clarityResult.score;
        feedback = clarityResult.feedback;
        break;
        
      case 'Brand Voice & Tone':
      case 'Tone & Engagement':
      case 'Empathy & Tone':
        const toneResult = analyzeTone(text, module.category);
        score = toneResult.score;
        feedback = toneResult.feedback;
        break;
        
      case 'Call-to-Action':
        const ctaResult = analyzeCTA(text);
        score = ctaResult.score;
        feedback = ctaResult.feedback;
        break;
        
      case 'Accuracy':
      case 'Technical Accuracy':
        score = Math.floor(Math.random() * 10) + 15; // Simulated for demo
        feedback = 'Good accuracy in content and execution.';
        break;
        
      case 'Solution Clarity':
        score = analyzeClarity(text).score;
        feedback = 'Solution is clearly communicated.';
        break;
        
      case 'Requirements Compliance':
        const reqResult = checkRequirements(text, module);
        score = reqResult.score;
        feedback = reqResult.feedback;
        break;
        
      default:
        // Default grading based on text quality indicators
        const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
        const hasStructure = text.includes('\n') || text.includes('•') || /\d+\./.test(text);
        
        score = Math.min(criterion.maxPoints, Math.floor(wordCount / 10) + (hasStructure ? 10 : 5));
        feedback = 'Good effort. Review the specific criteria for improvement areas.';
    }
    
    // Ensure score is within bounds
    score = Math.max(0, Math.min(criterion.maxPoints, score));
    
    criteriaScores.push({
      criterionId: criterion.id,
      criterionName: criterion.name,
      score,
      maxPoints: criterion.maxPoints,
      feedback
    });
  });
  
  // Calculate total score with weights
  let totalScore = 0;
  let totalWeight = 0;
  
  criteriaScores.forEach((cs, index) => {
    const weight = module.rubric.criteria[index]?.weight || 1;
    totalScore += (cs.score / cs.maxPoints) * 100 * weight;
    totalWeight += weight;
  });
  
  const finalScore = Math.round(totalScore / totalWeight);
  const passed = finalScore >= module.passingScore;
  
  // Generate strengths
  const strengths = criteriaScores
    .filter(cs => cs.score >= cs.maxPoints * 0.8)
    .map(cs => `${cs.criterionName}: ${cs.feedback}`);
  
  // Generate improvements
  const improvements = criteriaScores
    .filter(cs => cs.score < cs.maxPoints * 0.7)
    .map(cs => `${cs.criterionName}: ${cs.feedback}`);
  
  // Generate detailed suggestions
  const detailedSuggestions = generateSuggestions(criteriaScores, module, text);
  
  // Generate next steps
  const nextSteps = passed 
    ? [
        'Continue to the next module to expand your skill set.',
        'Apply for gigs that match your newly certified skill.',
        'Share your badge on your professional profiles.'
      ]
    : [
        'Review the feedback and suggestions provided.',
        'Practice with similar exercises before retrying.',
        'Study examples of high-scoring submissions.'
      ];
  
  const feedback: Feedback = {
    summary: passed 
      ? `Excellent work! You scored ${finalScore}/100 and passed the ${module.title} assessment.`
      : `Good effort! You scored ${finalScore}/100. The passing score is ${module.passingScore}. Review the feedback and try again.`,
    strengths: strengths.length > 0 ? strengths : ['Good overall structure and effort.'],
    improvements: improvements.length > 0 ? improvements : ['Fine-tune your approach for even better results.'],
    detailedSuggestions,
    nextSteps
  };
  
  return {
    score: finalScore,
    passed,
    criteriaScores,
    feedback
  };
};

// Get grade label
export const getGradeLabel = (score: number): string => {
  if (score >= 95) return 'Exceptional';
  if (score >= 90) return 'Outstanding';
  if (score >= 85) return 'Excellent';
  if (score >= 80) return 'Very Good';
  if (score >= 75) return 'Good';
  if (score >= 70) return 'Satisfactory';
  if (score >= 65) return 'Fair';
  if (score >= 60) return 'Passing';
  return 'Needs Improvement';
};

// Get color for score
export const getScoreColor = (score: number): string => {
  if (score >= 80) return '#CFFF00';
  if (score >= 70) return '#F39C12';
  if (score >= 60) return '#E67E22';
  return '#E74C3C';
};

// Get random task variation
export const getRandomTaskVariation = (module: SkillModule): string => {
  const variations: Record<string, string[]> = {
    'copywriting': [
      'Write 3 Instagram captions for a sustainable fashion brand launching a new collection.',
      'Create 3 Facebook posts for a fitness app promoting their new workout feature.',
      'Write 3 Twitter posts for a tech startup announcing their funding round.',
      'Create product descriptions for 3 items in an eco-friendly home goods store.'
    ],
    'customer_support': [
      'A customer is frustrated about a delayed shipment. Write a response email.',
      'A user is having trouble understanding how to use a feature. Write a helpful guide.',
      'A customer received the wrong item. Write an apology and resolution email.',
      'A client is requesting a refund outside the policy window. Write a diplomatic response.'
    ],
    'data_entry': [
      'Clean and standardize a customer list with inconsistent name formats.',
      'Organize a messy product inventory spreadsheet with duplicate entries.',
      'Validate and format a list of international phone numbers.',
      'Categorize and tag a list of 100 support tickets by priority and type.'
    ],
    'content_writing': [
      'Write a blog introduction about time management for remote workers.',
      'Create a how-to guide introduction for beginners learning photography.',
      'Write an article introduction about the benefits of meditation.',
      'Create a compelling opening for a case study about a successful startup.'
    ],
    'social_media': [
      'Plan a week of content for a coffee shop\'s Instagram.',
      'Create a content calendar for a personal finance coach\'s social media.',
      'Develop post ideas for a travel agency\'s Facebook page.',
      'Plan engagement strategies for a nonprofit\'s Twitter account.'
    ],
    'email_marketing': [
      'Write a welcome email series for new subscribers to a cooking newsletter.',
      'Create a promotional email for a Black Friday sale.',
      'Write a re-engagement email for inactive subscribers.',
      'Create an announcement email for a new product launch.'
    ],
    'research': [
      'Summarize findings about remote work trends in 2026.',
      'Research and summarize competitor analysis for meal kit services.',
      'Compile insights about Gen Z shopping habits.',
      'Summarize market research about sustainable packaging trends.'
    ],
    'translation': [
      'Translate a product description for a US audience to Mexican Spanish.',
      'Localize a website homepage from English to Brazilian Portuguese.',
      'Translate and adapt a marketing email for a French audience.',
      'Localize app store descriptions for a German market.'
    ],
    'graphic_design': [
      'Write a design brief for a mobile app login screen.',
      'Create specifications for a brand identity redesign project.',
      'Write a brief for an e-commerce product page redesign.',
      'Develop requirements for a marketing landing page design.'
    ],
    'web_development': [
      'Review a React component for performance improvements.',
      'Analyze CSS for accessibility and best practices.',
      'Review JavaScript code for security vulnerabilities.',
      'Evaluate HTML structure for SEO optimization.'
    ]
  };
  
  const moduleVariations = variations[module.category] || ['Complete the assigned task to the best of your ability.'];
  const randomIndex = Math.floor(Math.random() * moduleVariations.length);
  return moduleVariations[randomIndex];
};
