import type { SkillModule, Gig, Badge, UserStats } from '@/types';

export const skillModules: SkillModule[] = [
  {
    id: 'mod-001',
    slug: 'copywriting-instagram',
    title: 'Instagram Copywriting',
    category: 'copywriting',
    description: 'Master the art of writing engaging Instagram captions that drive engagement and conversions. Learn to craft hooks, use CTAs effectively, and maintain brand voice.',
    shortDescription: 'Write captions that convert followers into customers',
    difficulty: 'beginner',
    estimatedTime: 20,
    taskPrompt: 'Write 3 Instagram captions for a sustainable coffee brand launching a new oat milk latte. Each caption should include a hook, product benefits, and a clear call-to-action.',
    instructions: [
      'Write 3 distinct captions (50-150 words each)',
      'Include an attention-grabbing hook in the first line',
      'Highlight at least 2 product benefits',
      'Add a clear call-to-action',
      'Use appropriate hashtags (3-5 per caption)'
    ],
    constraints: [
      'Maximum 150 words per caption',
      'Must mention sustainability or eco-friendliness',
      'Tone should be friendly and approachable',
      'No emojis in the first line'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-001',
          name: 'Hook & Attention',
          description: 'First line grabs attention and encourages reading',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-001', description: 'Strong opening hook', points: 15 },
            { id: 'chk-002', description: 'Creates curiosity', points: 10 }
          ]
        },
        {
          id: 'crit-002',
          name: 'Clarity & Structure',
          description: 'Message is clear, well-organized, and easy to read',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-003', description: 'Logical flow', points: 10 },
            { id: 'chk-004', description: 'Clear message', points: 10 },
            { id: 'chk-005', description: 'Appropriate length', points: 5 }
          ]
        },
        {
          id: 'crit-003',
          name: 'Brand Voice & Tone',
          description: 'Consistent, appropriate tone that matches the brand',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-006', description: 'Friendly tone', points: 10 },
            { id: 'chk-007', description: 'Brand alignment', points: 10 },
            { id: 'chk-008', description: 'Eco-conscious messaging', points: 5 }
          ]
        },
        {
          id: 'crit-004',
          name: 'Call-to-Action',
          description: 'Clear, compelling CTA that drives action',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-009', description: 'Clear CTA present', points: 15 },
            { id: 'chk-010', description: 'Compelling language', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 75,
    icon: '/icons/copywriting.png',
    color: '#CFFF00'
  },
  {
    id: 'mod-002',
    slug: 'customer-support-email',
    title: 'Customer Support Email',
    category: 'customer_support',
    description: 'Learn to write professional, empathetic customer support emails that resolve issues while maintaining brand reputation.',
    shortDescription: 'Write support emails that turn complaints into loyalty',
    difficulty: 'intermediate',
    estimatedTime: 25,
    taskPrompt: 'A customer received a damaged product and is requesting a refund. Write a professional email response that acknowledges their frustration, offers a solution, and maintains the company\'s positive reputation.',
    instructions: [
      'Write a complete email response (100-200 words)',
      'Acknowledge the customer\'s issue with empathy',
      'Provide a clear solution or next steps',
      'Include a sincere apology',
      'End with a positive closing'
    ],
    constraints: [
      'Must acknowledge the specific issue (damaged product)',
      'Offer either refund or replacement',
      'Tone must be empathetic but professional',
      'Include contact information for follow-up'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-005',
          name: 'Empathy & Tone',
          description: 'Shows genuine understanding and appropriate emotional response',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-011', description: 'Acknowledges frustration', points: 10 },
            { id: 'chk-012', description: 'Sincere apology', points: 10 },
            { id: 'chk-013', description: 'Professional tone', points: 5 }
          ]
        },
        {
          id: 'crit-006',
          name: 'Solution Clarity',
          description: 'Clear, actionable solution provided',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-014', description: 'Specific solution offered', points: 15 },
            { id: 'chk-015', description: 'Clear next steps', points: 10 }
          ]
        },
        {
          id: 'crit-007',
          name: 'Professional Structure',
          description: 'Well-structured email with proper formatting',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-016', description: 'Proper greeting', points: 5 },
            { id: 'chk-017', description: 'Logical paragraph structure', points: 10 },
            { id: 'chk-018', description: 'Professional closing', points: 10 }
          ]
        },
        {
          id: 'crit-008',
          name: 'Brand Representation',
          description: 'Maintains positive brand image throughout',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-019', description: 'Positive language', points: 10 },
            { id: 'chk-020', description: 'Builds trust', points: 10 },
            { id: 'chk-021', description: 'Contact info provided', points: 5 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 80,
    icon: '/icons/email.png',
    color: '#00D9FF'
  },
  {
    id: 'mod-003',
    slug: 'data-entry-cleanup',
    title: 'Data Entry & Cleanup',
    category: 'data_entry',
    description: 'Demonstrate your ability to clean, organize, and validate data efficiently and accurately.',
    shortDescription: 'Clean and organize messy data like a pro',
    difficulty: 'beginner',
    estimatedTime: 30,
    taskPrompt: 'You received a messy customer list with inconsistent formatting. Clean the data by standardizing names, formatting phone numbers, and validating email addresses.',
    instructions: [
      'Standardize all names to Proper Case',
      'Format phone numbers as (XXX) XXX-XXXX',
      'Identify and flag invalid email addresses',
      'Remove duplicate entries',
      'Organize data in a clean table format'
    ],
    constraints: [
      'Must maintain data accuracy',
      'All phone numbers must follow the same format',
      'Flag at least 2 invalid emails',
      'Remove exact duplicates only'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-009',
          name: 'Accuracy',
          description: 'Data is cleaned without introducing errors',
          maxPoints: 30,
          weight: 1.2,
          checkpoints: [
            { id: 'chk-022', description: 'No data loss', points: 15 },
            { id: 'chk-023', description: 'Correct formatting', points: 15 }
          ]
        },
        {
          id: 'crit-010',
          name: 'Consistency',
          description: 'All data follows standardized formats',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-024', description: 'Name formatting', points: 10 },
            { id: 'chk-025', description: 'Phone formatting', points: 10 },
            { id: 'chk-026', description: 'Email validation', points: 5 }
          ]
        },
        {
          id: 'crit-011',
          name: 'Organization',
          description: 'Data is well-organized and easy to read',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-027', description: 'Clean table format', points: 15 },
            { id: 'chk-028', description: 'Logical sorting', points: 10 }
          ]
        },
        {
          id: 'crit-012',
          name: 'Attention to Detail',
          description: 'Catches errors and duplicates',
          maxPoints: 20,
          weight: 0.8,
          checkpoints: [
            { id: 'chk-029', description: 'Duplicates removed', points: 10 },
            { id: 'chk-030', description: 'Invalid emails flagged', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 70,
    icon: '/icons/database.png',
    color: '#FF6B6B'
  },
  {
    id: 'mod-004',
    slug: 'blog-content-writing',
    title: 'Blog Content Writing',
    category: 'content_writing',
    description: 'Create engaging blog content that informs, entertains, and drives reader engagement.',
    shortDescription: 'Write blog posts that readers actually finish',
    difficulty: 'intermediate',
    estimatedTime: 45,
    taskPrompt: 'Write a 300-word blog post introduction about "The Benefits of Remote Work for Small Businesses". Include a hook, problem statement, and preview of solutions.',
    instructions: [
      'Write a compelling headline',
      'Create an attention-grabbing opening (first 2 sentences)',
      'Identify a clear problem or pain point',
      'Preview 3 benefits/solutions',
      'End with a transition to the main content'
    ],
    constraints: [
      '250-350 words',
      'Must include statistics or data point',
      'Tone should be professional but conversational',
      'Use subheadings for structure'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-013',
          name: 'Headline & Hook',
          description: 'Compelling headline and opening that grabs attention',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-031', description: 'Strong headline', points: 10 },
            { id: 'chk-032', description: 'Engaging hook', points: 15 }
          ]
        },
        {
          id: 'crit-014',
          name: 'Content Quality',
          description: 'Valuable, well-researched content',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-033', description: 'Clear problem statement', points: 10 },
            { id: 'chk-034', description: 'Data/statistics included', points: 10 },
            { id: 'chk-035', description: 'Relevant content', points: 5 }
          ]
        },
        {
          id: 'crit-015',
          name: 'Structure & Flow',
          description: 'Well-organized with smooth transitions',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-036', description: 'Clear subheadings', points: 10 },
            { id: 'chk-037', description: 'Logical flow', points: 10 },
            { id: 'chk-038', description: 'Smooth transitions', points: 5 }
          ]
        },
        {
          id: 'crit-016',
          name: 'Tone & Engagement',
          description: 'Appropriate tone that keeps readers engaged',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-039', description: 'Professional yet conversational', points: 15 },
            { id: 'chk-040', description: 'Reader engagement', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 75,
    icon: '/icons/content.png',
    color: '#9B59B6'
  },
  {
    id: 'mod-005',
    slug: 'social-media-strategy',
    title: 'Social Media Strategy',
    category: 'social_media',
    description: 'Develop a comprehensive social media strategy that aligns with business goals and engages target audiences.',
    shortDescription: 'Create strategies that grow social presence',
    difficulty: 'advanced',
    estimatedTime: 40,
    taskPrompt: 'Create a 2-week content calendar for a fitness app targeting busy professionals. Include post types, themes, and posting schedule.',
    instructions: [
      'Define target audience clearly',
      'Create 10 content ideas across different formats',
      'Schedule posts across 2 weeks',
      'Include engagement tactics',
      'Suggest 2-3 relevant hashtags per post'
    ],
    constraints: [
      'Must address busy professionals\' pain points',
      'Include mix of educational and promotional content',
      'Posts should be realistic to create',
      'Consider optimal posting times'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-017',
          name: 'Audience Understanding',
          description: 'Clear understanding of target audience',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-041', description: 'Audience defined', points: 10 },
            { id: 'chk-042', description: 'Pain points addressed', points: 15 }
          ]
        },
        {
          id: 'crit-018',
          name: 'Content Variety',
          description: 'Diverse, engaging content mix',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-043', description: 'Multiple content formats', points: 15 },
            { id: 'chk-044', description: 'Balanced mix', points: 10 }
          ]
        },
        {
          id: 'crit-019',
          name: 'Strategy & Planning',
          description: 'Well-thought-out schedule and approach',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-045', description: 'Logical posting schedule', points: 15 },
            { id: 'chk-046', description: 'Engagement tactics', points: 10 }
          ]
        },
        {
          id: 'crit-020',
          name: 'Practicality',
          description: 'Realistic and executable plan',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-047', description: 'Realistic content', points: 15 },
            { id: 'chk-048', description: 'Clear execution steps', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 80,
    icon: '/icons/social.png',
    color: '#E74C3C'
  },
  {
    id: 'mod-006',
    slug: 'email-marketing-campaign',
    title: 'Email Marketing Campaign',
    category: 'email_marketing',
    description: 'Design and write compelling email marketing campaigns that drive opens, clicks, and conversions.',
    shortDescription: 'Write emails that get opened and clicked',
    difficulty: 'intermediate',
    estimatedTime: 35,
    taskPrompt: 'Write a promotional email for an online course platform offering 30% off annual subscriptions. Include subject line, preview text, and full email body.',
    instructions: [
      'Write 3 subject line options (A/B test ready)',
      'Create compelling preview text',
      'Write email body (150-250 words)',
      'Include clear CTA button text',
      'Add P.S. section for urgency'
    ],
    constraints: [
      'Subject lines under 50 characters',
      'Email body 150-250 words',
      'Must create urgency without being pushy',
      'Include specific discount (30%)'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-021',
          name: 'Subject Lines',
          description: 'Compelling, clickable subject lines',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-049', description: '3 distinct options', points: 10 },
            { id: 'chk-050', description: 'Under 50 characters', points: 5 },
            { id: 'chk-051', description: 'Compelling language', points: 10 }
          ]
        },
        {
          id: 'crit-022',
          name: 'Email Body',
          description: 'Engaging content that drives action',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-052', description: 'Strong opening', points: 10 },
            { id: 'chk-053', description: 'Value proposition clear', points: 10 },
            { id: 'chk-054', description: 'Appropriate length', points: 5 }
          ]
        },
        {
          id: 'crit-023',
          name: 'Call-to-Action',
          description: 'Clear, compelling CTA',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-055', description: 'Clear CTA text', points: 15 },
            { id: 'chk-056', description: 'Urgency created', points: 10 }
          ]
        },
        {
          id: 'crit-024',
          name: 'Overall Strategy',
          description: 'Cohesive campaign approach',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-057', description: 'Preview text effective', points: 10 },
            { id: 'chk-058', description: 'P.S. adds urgency', points: 10 },
            { id: 'chk-059', description: 'Consistent messaging', points: 5 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 75,
    icon: '/icons/marketing.png',
    color: '#F39C12'
  },
  {
    id: 'mod-007',
    slug: 'market-research-summary',
    title: 'Market Research Summary',
    category: 'research',
    description: 'Synthesize research findings into clear, actionable summaries for business decision-making.',
    shortDescription: 'Turn research into actionable insights',
    difficulty: 'advanced',
    estimatedTime: 50,
    taskPrompt: 'Summarize key findings from a market research report on remote work tools. Provide insights, trends, and recommendations for a SaaS company.',
    instructions: [
      'Summarize 3 key findings',
      'Identify 2 emerging trends',
      'Provide 3 actionable recommendations',
      'Include data points to support findings',
      'Write for executive audience'
    ],
    constraints: [
      '300-400 words total',
      'Use bullet points for key findings',
      'Recommendations must be specific and actionable',
      'Tone should be professional and concise'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-025',
          name: 'Insight Quality',
          description: 'Deep, meaningful insights from data',
          maxPoints: 30,
          weight: 1.2,
          checkpoints: [
            { id: 'chk-060', description: 'Key findings clear', points: 15 },
            { id: 'chk-061', description: 'Trends identified', points: 15 }
          ]
        },
        {
          id: 'crit-026',
          name: 'Actionability',
          description: 'Clear, practical recommendations',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-062', description: 'Specific recommendations', points: 15 },
            { id: 'chk-063', description: 'Actionable steps', points: 10 }
          ]
        },
        {
          id: 'crit-027',
          name: 'Clarity & Structure',
          description: 'Well-organized, easy to understand',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-064', description: 'Clear structure', points: 10 },
            { id: 'chk-065', description: 'Appropriate formatting', points: 10 },
            { id: 'chk-066', description: 'Executive-friendly', points: 5 }
          ]
        },
        {
          id: 'crit-028',
          name: 'Data Support',
          description: 'Findings backed by evidence',
          maxPoints: 20,
          weight: 0.8,
          checkpoints: [
            { id: 'chk-067', description: 'Data points included', points: 10 },
            { id: 'chk-068', description: 'Evidence supports claims', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 80,
    icon: '/icons/research.png',
    color: '#1ABC9C'
  },
  {
    id: 'mod-008',
    slug: 'translation-localization',
    title: 'Translation & Localization',
    category: 'translation',
    description: 'Translate and adapt content for different cultures while maintaining meaning and tone.',
    shortDescription: 'Translate content that feels native',
    difficulty: 'intermediate',
    estimatedTime: 40,
    taskPrompt: 'Translate and localize a product description from English to Spanish for a Mexican audience. Adapt cultural references and ensure natural flow.',
    instructions: [
      'Translate the product description accurately',
      'Adapt any cultural references for Mexican audience',
      'Maintain brand voice and tone',
      'Ensure natural, fluent Spanish',
      'Keep formatting and structure'
    ],
    constraints: [
      'Must use Mexican Spanish variants',
      'Maintain all product features mentioned',
      'Keep similar length to original',
      'No literal translations of idioms'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-029',
          name: 'Accuracy',
          description: 'Accurate translation of meaning',
          maxPoints: 30,
          weight: 1.2,
          checkpoints: [
            { id: 'chk-069', description: 'Meaning preserved', points: 20 },
            { id: 'chk-070', description: 'No errors', points: 10 }
          ]
        },
        {
          id: 'crit-030',
          name: 'Localization',
          description: 'Culturally appropriate adaptation',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-071', description: 'Cultural references adapted', points: 15 },
            { id: 'chk-072', description: 'Regional appropriateness', points: 10 }
          ]
        },
        {
          id: 'crit-031',
          name: 'Fluency',
          description: 'Natural, flowing target language',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-073', description: 'Natural phrasing', points: 15 },
            { id: 'chk-074', description: 'No awkward constructions', points: 10 }
          ]
        },
        {
          id: 'crit-032',
          name: 'Brand Voice',
          description: 'Consistent tone and style',
          maxPoints: 20,
          weight: 0.8,
          checkpoints: [
            { id: 'chk-075', description: 'Tone maintained', points: 10 },
            { id: 'chk-076', description: 'Style consistent', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 75,
    icon: '/icons/translation.png',
    color: '#3498DB'
  },
  {
    id: 'mod-009',
    slug: 'ui-design-brief',
    title: 'UI Design Brief',
    category: 'graphic_design',
    description: 'Create clear, comprehensive design briefs that guide designers to deliver exactly what clients need.',
    shortDescription: 'Write briefs that get designs right the first time',
    difficulty: 'intermediate',
    estimatedTime: 35,
    taskPrompt: 'Write a design brief for a mobile app onboarding screen. Include objectives, target audience, brand guidelines, and specific requirements.',
    instructions: [
      'Define clear project objectives',
      'Describe target audience in detail',
      'Specify brand colors and typography',
      'List required elements and content',
      'Include inspiration or reference examples'
    ],
    constraints: [
      '300-500 words',
      'Must include at least 5 specific requirements',
      'Brand guidelines must be clear',
      'Include success metrics'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-033',
          name: 'Clarity',
          description: 'Clear, unambiguous requirements',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-077', description: 'Objectives clear', points: 15 },
            { id: 'chk-078', description: 'Requirements specific', points: 10 }
          ]
        },
        {
          id: 'crit-034',
          name: 'Completeness',
          description: 'All necessary information included',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-079', description: 'Audience defined', points: 10 },
            { id: 'chk-080', description: 'Brand guidelines clear', points: 10 },
            { id: 'chk-081', description: 'Requirements complete', points: 5 }
          ]
        },
        {
          id: 'crit-035',
          name: 'Practicality',
          description: 'Realistic and actionable brief',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-082', description: 'Achievable scope', points: 15 },
            { id: 'chk-083', description: 'Clear constraints', points: 10 }
          ]
        },
        {
          id: 'crit-036',
          name: 'Inspiration',
          description: 'Helpful references and examples',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-084', description: 'References included', points: 15 },
            { id: 'chk-085', description: 'Success metrics defined', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 75,
    icon: '/icons/design.png',
    color: '#E91E63'
  },
  {
    id: 'mod-010',
    slug: 'frontend-code-review',
    title: 'Frontend Code Review',
    category: 'web_development',
    description: 'Review and improve frontend code for better performance, accessibility, and maintainability.',
    shortDescription: 'Write code reviews that improve quality',
    difficulty: 'advanced',
    estimatedTime: 45,
    taskPrompt: 'Review a provided React component and provide feedback on performance, accessibility, code style, and best practices.',
    instructions: [
      'Identify at least 3 performance issues',
      'Find 2 accessibility improvements',
      'Suggest 2 code style improvements',
      'Recommend best practices',
      'Provide refactored code example'
    ],
    constraints: [
      'Feedback must be constructive and specific',
      'Include line references where possible',
      'Explain why each change is needed',
      'Prioritize issues by severity'
    ],
    rubric: {
      criteria: [
        {
          id: 'crit-037',
          name: 'Technical Accuracy',
          description: 'Correct identification of issues',
          maxPoints: 30,
          weight: 1.2,
          checkpoints: [
            { id: 'chk-086', description: 'Performance issues found', points: 15 },
            { id: 'chk-087', description: 'Accessibility issues found', points: 15 }
          ]
        },
        {
          id: 'crit-038',
          name: 'Code Quality',
          description: 'Focus on maintainability and best practices',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-088', description: 'Style improvements', points: 15 },
            { id: 'chk-089', description: 'Best practices suggested', points: 10 }
          ]
        },
        {
          id: 'crit-039',
          name: 'Communication',
          description: 'Clear, constructive feedback',
          maxPoints: 25,
          weight: 1,
          checkpoints: [
            { id: 'chk-090', description: 'Constructive tone', points: 15 },
            { id: 'chk-091', description: 'Clear explanations', points: 10 }
          ]
        },
        {
          id: 'crit-040',
          name: 'Solution Quality',
          description: 'Practical, improved code provided',
          maxPoints: 20,
          weight: 0.8,
          checkpoints: [
            { id: 'chk-092', description: 'Refactored code provided', points: 10 },
            { id: 'chk-093', description: 'Code is improved', points: 10 }
          ]
        }
      ],
      totalPoints: 100
    },
    passingScore: 80,
    icon: '/icons/code.png',
    color: '#00BCD4'
  }
];

export const gigs: Gig[] = [
  {
    id: 'gig-001',
    title: 'Product Description Rewrite',
    description: 'Rewrite 50 product descriptions for an e-commerce store selling sustainable home goods. Focus on SEO and conversion optimization.',
    category: 'copywriting',
    requirements: ['SEO knowledge', 'E-commerce experience', 'Sustainability interest'],
    requiredModules: ['mod-001'],
    budget: '$200-300',
    duration: '2-3 days',
    difficulty: 'medium',
    status: 'locked',
    clientName: 'EcoHome Store',
    postedAt: new Date('2026-02-20')
  },
  {
    id: 'gig-002',
    title: 'Email Support Cleanup',
    description: 'Review and improve 100 customer support email templates for a SaaS company. Ensure consistent tone and clarity.',
    category: 'customer_support',
    requirements: ['Support experience', 'Template writing', 'Brand voice'],
    requiredModules: ['mod-002'],
    budget: '$150-250',
    duration: '3-4 days',
    difficulty: 'easy',
    status: 'locked',
    clientName: 'TechFlow SaaS',
    postedAt: new Date('2026-02-22')
  },
  {
    id: 'gig-003',
    title: 'Customer Database Cleanup',
    description: 'Clean and organize a 5,000-record customer database. Standardize formats, remove duplicates, and validate information.',
    category: 'data_entry',
    requirements: ['Excel/Google Sheets', 'Data validation', 'Attention to detail'],
    requiredModules: ['mod-003'],
    budget: '$300-400',
    duration: '5-7 days',
    difficulty: 'medium',
    status: 'locked',
    clientName: 'RetailMax Inc',
    postedAt: new Date('2026-02-21')
  },
  {
    id: 'gig-004',
    title: 'Blog Post Series',
    description: 'Write 5 blog posts (800 words each) about remote work productivity for a productivity app blog.',
    category: 'content_writing',
    requirements: ['Blog writing experience', 'Remote work knowledge', 'SEO basics'],
    requiredModules: ['mod-004'],
    budget: '$400-600',
    duration: '1-2 weeks',
    difficulty: 'medium',
    status: 'locked',
    clientName: 'ProductivityPro',
    postedAt: new Date('2026-02-23')
  },
  {
    id: 'gig-005',
    title: 'Social Media Management',
    description: 'Create and schedule 2 weeks of content for a fitness brand\'s Instagram and Twitter accounts.',
    category: 'social_media',
    requirements: ['Social media experience', 'Fitness industry knowledge', 'Content creation'],
    requiredModules: ['mod-005'],
    budget: '$250-350',
    duration: '1 week',
    difficulty: 'medium',
    status: 'locked',
    clientName: 'FitLife Brand',
    postedAt: new Date('2026-02-24')
  },
  {
    id: 'gig-006',
    title: 'Email Campaign Series',
    description: 'Write a 5-email welcome series for an online course platform. Focus on engagement and conversions.',
    category: 'email_marketing',
    requirements: ['Email marketing experience', 'Copywriting skills', 'Conversion optimization'],
    requiredModules: ['mod-006'],
    budget: '$350-500',
    duration: '1 week',
    difficulty: 'hard',
    status: 'locked',
    clientName: 'LearnHub',
    postedAt: new Date('2026-02-23')
  },
  {
    id: 'gig-007',
    title: 'Competitor Analysis Report',
    description: 'Research and summarize 5 competitors for a fintech startup. Include feature comparison and market positioning.',
    category: 'research',
    requirements: ['Research skills', 'Fintech knowledge', 'Report writing'],
    requiredModules: ['mod-007'],
    budget: '$400-550',
    duration: '1 week',
    difficulty: 'hard',
    status: 'locked',
    clientName: 'FinStart',
    postedAt: new Date('2026-02-22')
  },
  {
    id: 'gig-008',
    title: 'Website Localization',
    description: 'Translate and localize a 20-page website from English to Spanish for a Latin American market.',
    category: 'translation',
    requirements: ['Native Spanish speaker', 'Localization experience', 'Web content translation'],
    requiredModules: ['mod-008'],
    budget: '$600-900',
    duration: '2-3 weeks',
    difficulty: 'hard',
    status: 'locked',
    clientName: 'GlobalTech',
    postedAt: new Date('2026-02-21')
  },
  {
    id: 'gig-009',
    title: 'Landing Page Design Brief',
    description: 'Create a comprehensive design brief for a new SaaS product landing page. Include all specifications for designers.',
    category: 'graphic_design',
    requirements: ['Design brief experience', 'SaaS knowledge', 'UX understanding'],
    requiredModules: ['mod-009'],
    budget: '$200-300',
    duration: '3-5 days',
    difficulty: 'medium',
    status: 'locked',
    clientName: 'CloudBase',
    postedAt: new Date('2026-02-24')
  },
  {
    id: 'gig-010',
    title: 'Code Review & Optimization',
    description: 'Review and optimize a React dashboard application for performance and accessibility.',
    category: 'web_development',
    requirements: ['React expertise', 'Performance optimization', 'Accessibility knowledge'],
    requiredModules: ['mod-010'],
    budget: '$500-750',
    duration: '1-2 weeks',
    difficulty: 'hard',
    status: 'locked',
    clientName: 'DevStudio',
    postedAt: new Date('2026-02-23')
  }
];

export const sampleBadges: Badge[] = [
  {
    id: 'badge-001',
    userId: 'user-001',
    moduleId: 'mod-001',
    moduleTitle: 'Instagram Copywriting',
    earnedAt: new Date('2026-02-15'),
    score: 88,
    icon: 'PenTool',
    color: '#CFFF00'
  },
  {
    id: 'badge-002',
    userId: 'user-001',
    moduleId: 'mod-002',
    moduleTitle: 'Customer Support Email',
    earnedAt: new Date('2026-02-18'),
    score: 92,
    icon: 'Mail',
    color: '#00D9FF'
  }
];

export const defaultUserStats: UserStats = {
  totalSubmissions: 5,
  passedSubmissions: 3,
  averageScore: 82,
  totalBadges: 2,
  unlockedGigs: 4,
  streakDays: 7,
  rank: 'Rising Talent'
};

export const getModuleBySlug = (slug: string): SkillModule | undefined => {
  return skillModules.find(m => m.slug === slug);
};

export const getModuleById = (id: string): SkillModule | undefined => {
  return skillModules.find(m => m.id === id);
};

export const getRandomModule = (): SkillModule => {
  const randomIndex = Math.floor(Math.random() * skillModules.length);
  return skillModules[randomIndex];
};

export const getModulesByCategory = (category: string): SkillModule[] => {
  return skillModules.filter(m => m.category === category);
};

export const getUnlockedGigs = (passedModuleIds: string[]): Gig[] => {
  return gigs.map(gig => ({
    ...gig,
    status: gig.requiredModules.every(id => passedModuleIds.includes(id)) ? 'unlocked' : 'locked' as 'locked' | 'unlocked' | 'applied' | 'completed'
  }));
};

// Random task variations for each module category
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
