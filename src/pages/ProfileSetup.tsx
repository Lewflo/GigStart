import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, MapPin, Briefcase, GraduationCap, Link as LinkIcon,
  Plus, X, Edit2, Check, Globe, Linkedin, Github, Twitter,
  Save, ArrowLeft, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';

const WORK_STATUS_OPTIONS = [
  { value: 'open_to_work', label: 'Open to Work', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { value: 'open_to_collaborate', label: 'Open to Collaborate', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { value: 'employed', label: 'Employed', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { value: 'not_looking', label: 'Not Looking', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
];

const SKILL_SUGGESTIONS = [
  'Copywriting', 'Content Writing', 'SEO', 'Social Media', 'Email Marketing',
  'Customer Support', 'Data Entry', 'Research', 'Translation', 'Graphic Design',
  'Web Development', 'React', 'TypeScript', 'Python', 'Figma',
  'Project Management', 'Virtual Assistance', 'Proofreading', 'Editing'
];

export default function ProfileSetup() {
  const navigate = useNavigate();
  const { user, updateProfile, addExperience, removeExperience, addEducation, removeEducation } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);
  
  // Form states
  const [profileData, setProfileData] = useState({
    headline: user?.profile?.headline || '',
    bio: user?.profile?.bio || '',
    status: user?.profile?.status || 'open_to_work',
    location: user?.profile?.location || '',
    skills: user?.profile?.skills || [],
    socialLinks: {
      linkedin: user?.profile?.socialLinks?.linkedin || '',
      github: user?.profile?.socialLinks?.github || '',
      portfolio: user?.profile?.socialLinks?.portfolio || '',
      twitter: user?.profile?.socialLinks?.twitter || '',
    }
  });

  // Experience form
  const [showExpForm, setShowExpForm] = useState(false);
  const [expData, setExpData] = useState({
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });

  // Education form
  const [showEduForm, setShowEduForm] = useState(false);
  const [eduData, setEduData] = useState({
    school: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: ''
  });

  const handleSaveProfile = () => {
    updateProfile(profileData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleAddSkill = () => {
    if (newSkill && !profileData.skills.includes(newSkill)) {
      setProfileData({
        ...profileData,
        skills: [...profileData.skills, newSkill]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter(s => s !== skill)
    });
  };

  const handleAddExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      ...expData
    };
    addExperience(newExp);
    setShowExpForm(false);
    setExpData({
      title: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    });
    toast.success('Experience added!');
  };

  const handleAddEducation = () => {
    const newEdu = {
      id: `edu-${Date.now()}`,
      ...eduData
    };
    addEducation(newEdu);
    setShowEduForm(false);
    setEduData({
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: ''
    });
    toast.success('Education added!');
  };

  const statusOption = WORK_STATUS_OPTIONS.find(s => s.value === profileData.status);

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

          {/* Profile Header Card */}
          <div className="neon-card bg-card/50 backdrop-blur overflow-hidden mb-6">
            {/* Cover Image */}
            <div className="h-48 bg-gradient-to-r from-primary/40 to-accent/40 relative">
              <div className="absolute inset-0 dot-grid opacity-30"></div>
            </div>
            
            {/* Profile Info */}
            <div className="px-6 pb-6">
              <div className="flex flex-col md:flex-row md:items-end -mt-16 mb-4">
                {/* Avatar */}
                <div className="w-32 h-32 rounded-full border-4 border-background bg-gradient-to-br from-[#CFFF00] to-[#00D9FF] flex items-center justify-center text-4xl font-bold text-gray-900">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                
                <div className="mt-4 md:mt-0 md:ml-4 md:mb-2 flex-1">
                  <h1 className="text-2xl font-bold">{user?.name}</h1>
                  <p className="text-muted-foreground">{user?.email}</p>
                </div>
                
                <div className="mt-4 md:mt-0 md:mb-2">
                  {!isEditing ? (
                    <Button onClick={() => setIsEditing(true)} variant="outline">
                      <Edit2 className="mr-2 w-4 h-4" />
                      Edit Profile
                    </Button>
                  ) : (
                    <Button onClick={handleSaveProfile} className="btn-accent">
                      <Save className="mr-2 w-4 h-4" />
                      Save Changes
                    </Button>
                  )}
                </div>
              </div>

              {/* Status Badge */}
              <div className="mb-4">
                {isEditing ? (
                  <Select 
                    value={profileData.status} 
                    onValueChange={(value) => setProfileData({...profileData, status: value as 'open_to_work' | 'open_to_collaborate' | 'not_looking' | 'employed'})}
                  >
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {WORK_STATUS_OPTIONS.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${statusOption?.color}`}>
                    <Sparkles className="w-4 h-4" />
                    {statusOption?.label}
                  </span>
                )}
              </div>

              {/* Headline */}
              {isEditing ? (
                <div className="mb-4">
                  <Label>Headline</Label>
                  <Input
                    value={profileData.headline}
                    onChange={(e) => setProfileData({...profileData, headline: e.target.value})}
                    placeholder="e.g., Freelance Copywriter & Content Strategist"
                    className="mt-1"
                  />
                </div>
              ) : (
                profileData.headline && (
                  <p className="text-lg text-muted-foreground mb-4">{profileData.headline}</p>
                )
              )}

              {/* Location */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {isEditing ? (
                  <div className="flex-1">
                    <Label>Location</Label>
                    <div className="relative mt-1">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        value={profileData.location}
                        onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                        placeholder="City, Country"
                        className="pl-10"
                      />
                    </div>
                  </div>
                ) : (
                  profileData.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {profileData.location}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-[#CFFF00]" />
              About
            </h2>
            {isEditing ? (
              <Textarea
                value={profileData.bio}
                onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                placeholder="Tell clients about yourself, your experience, and what you can help them with..."
                rows={5}
              />
            ) : (
              <p className="text-muted-foreground whitespace-pre-wrap">
                {profileData.bio || 'No bio added yet. Edit your profile to add one!'}
              </p>
            )}
          </div>

          {/* Skills Section */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#CFFF00]" />
              Skills
            </h2>
            
            {isEditing && (
              <div className="flex gap-2 mb-4 relative">
                <Input
                  value={newSkill}
                  onChange={(e) => {
                    setNewSkill(e.target.value);
                    setShowSkillSuggestions(true);
                  }}
                  placeholder="Add a skill"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                />
                <Button onClick={handleAddSkill} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
                
                {showSkillSuggestions && newSkill && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 max-h-48 overflow-auto">
                    {SKILL_SUGGESTIONS
                      .filter(s => s.toLowerCase().includes(newSkill.toLowerCase()))
                      .map(skill => (
                        <button
                          key={skill}
                          className="w-full text-left px-4 py-2 hover:bg-muted text-sm"
                          onClick={() => {
                            setNewSkill(skill);
                            setShowSkillSuggestions(false);
                          }}
                        >
                          {skill}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}
            
            <div className="flex flex-wrap gap-2">
              {profileData.skills.map((skill) => (
                <Badge 
                  key={skill} 
                  variant="secondary"
                  className="px-3 py-1 text-sm bg-accent/20 text-[#CFFF00] border border-accent/30"
                >
                  {skill}
                  {isEditing && (
                    <button 
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-2 hover:text-red-400"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </Badge>
              ))}
              {profileData.skills.length === 0 && (
                <p className="text-muted-foreground text-sm">No skills added yet</p>
              )}
            </div>
          </div>

          {/* Experience Section */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#CFFF00]" />
                Experience
              </h2>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowExpForm(!showExpForm)}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>

            {showExpForm && (
              <div className="bg-muted/50 rounded-lg p-4 mb-4 space-y-4">
                <Input
                  placeholder="Job Title"
                  value={expData.title}
                  onChange={(e) => setExpData({...expData, title: e.target.value})}
                />
                <Input
                  placeholder="Company"
                  value={expData.company}
                  onChange={(e) => setExpData({...expData, company: e.target.value})}
                />
                <Input
                  placeholder="Location"
                  value={expData.location}
                  onChange={(e) => setExpData({...expData, location: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="month"
                    placeholder="Start Date"
                    value={expData.startDate}
                    onChange={(e) => setExpData({...expData, startDate: e.target.value})}
                  />
                  {!expData.current && (
                    <Input
                      type="month"
                      placeholder="End Date"
                      value={expData.endDate}
                      onChange={(e) => setExpData({...expData, endDate: e.target.value})}
                    />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="current"
                    checked={expData.current}
                    onChange={(e) => setExpData({...expData, current: e.target.checked})}
                  />
                  <Label htmlFor="current">I currently work here</Label>
                </div>
                <Textarea
                  placeholder="Description"
                  value={expData.description}
                  onChange={(e) => setExpData({...expData, description: e.target.value})}
                />
                <div className="flex gap-2">
                  <Button onClick={handleAddExperience} className="btn-accent">
                    <Check className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button variant="ghost" onClick={() => setShowExpForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {user?.profile?.experience?.map((exp) => (
                <div key={exp.id} className="border-l-2 border-accent/30 pl-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{exp.title}</h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </p>
                      {exp.description && (
                        <p className="text-sm text-muted-foreground mt-2">{exp.description}</p>
                      )}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => removeExperience(exp.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {(!user?.profile?.experience || user.profile.experience.length === 0) && (
                <p className="text-muted-foreground text-sm">No experience added yet</p>
              )}
            </div>
          </div>

          {/* Education Section */}
          <div className="neon-card bg-card/50 backdrop-blur p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#CFFF00]" />
                Education
              </h2>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowEduForm(!showEduForm)}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>

            {showEduForm && (
              <div className="bg-muted/50 rounded-lg p-4 mb-4 space-y-4">
                <Input
                  placeholder="School/University"
                  value={eduData.school}
                  onChange={(e) => setEduData({...eduData, school: e.target.value})}
                />
                <Input
                  placeholder="Degree"
                  value={eduData.degree}
                  onChange={(e) => setEduData({...eduData, degree: e.target.value})}
                />
                <Input
                  placeholder="Field of Study"
                  value={eduData.field}
                  onChange={(e) => setEduData({...eduData, field: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="month"
                    placeholder="Start Date"
                    value={eduData.startDate}
                    onChange={(e) => setEduData({...eduData, startDate: e.target.value})}
                  />
                  <Input
                    type="month"
                    placeholder="End Date"
                    value={eduData.endDate}
                    onChange={(e) => setEduData({...eduData, endDate: e.target.value})}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddEducation} className="btn-accent">
                    <Check className="w-4 h-4 mr-1" />
                    Save
                  </Button>
                  <Button variant="ghost" onClick={() => setShowEduForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {user?.profile?.education?.map((edu) => (
                <div key={edu.id} className="border-l-2 border-accent/30 pl-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{edu.school}</h3>
                      <p className="text-muted-foreground">{edu.degree} in {edu.field}</p>
                      <p className="text-sm text-muted-foreground">
                        {edu.startDate} - {edu.endDate || 'Present'}
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => removeEducation(edu.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {(!user?.profile?.education || user.profile.education.length === 0) && (
                <p className="text-muted-foreground text-sm">No education added yet</p>
              )}
            </div>
          </div>

          {/* Social Links Section */}
          <div className="neon-card bg-card/50 backdrop-blur p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <LinkIcon className="w-5 h-5 text-[#CFFF00]" />
              Links
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-muted-foreground" />
                {isEditing ? (
                  <Input
                    value={profileData.socialLinks.linkedin}
                    onChange={(e) => setProfileData({
                      ...profileData,
                      socialLinks: {...profileData.socialLinks, linkedin: e.target.value}
                    })}
                    placeholder="LinkedIn URL"
                  />
                ) : (
                  profileData.socialLinks.linkedin ? (
                    <a 
                      href={profileData.socialLinks.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#CFFF00] hover:underline"
                    >
                      LinkedIn Profile
                    </a>
                  ) : (
                    <span className="text-muted-foreground">Not added</span>
                  )
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-muted-foreground" />
                {isEditing ? (
                  <Input
                    value={profileData.socialLinks.github}
                    onChange={(e) => setProfileData({
                      ...profileData,
                      socialLinks: {...profileData.socialLinks, github: e.target.value}
                    })}
                    placeholder="GitHub URL"
                  />
                ) : (
                  profileData.socialLinks.github ? (
                    <a 
                      href={profileData.socialLinks.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#CFFF00] hover:underline"
                    >
                      GitHub Profile
                    </a>
                  ) : (
                    <span className="text-muted-foreground">Not added</span>
                  )
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                {isEditing ? (
                  <Input
                    value={profileData.socialLinks.portfolio}
                    onChange={(e) => setProfileData({
                      ...profileData,
                      socialLinks: {...profileData.socialLinks, portfolio: e.target.value}
                    })}
                    placeholder="Portfolio URL"
                  />
                ) : (
                  profileData.socialLinks.portfolio ? (
                    <a 
                      href={profileData.socialLinks.portfolio} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#CFFF00] hover:underline"
                    >
                      Portfolio Website
                    </a>
                  ) : (
                    <span className="text-muted-foreground">Not added</span>
                  )
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Twitter className="w-5 h-5 text-muted-foreground" />
                {isEditing ? (
                  <Input
                    value={profileData.socialLinks.twitter}
                    onChange={(e) => setProfileData({
                      ...profileData,
                      socialLinks: {...profileData.socialLinks, twitter: e.target.value}
                    })}
                    placeholder="Twitter URL"
                  />
                ) : (
                  profileData.socialLinks.twitter ? (
                    <a 
                      href={profileData.socialLinks.twitter} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#CFFF00] hover:underline"
                    >
                      Twitter Profile
                    </a>
                  ) : (
                    <span className="text-muted-foreground">Not added</span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
