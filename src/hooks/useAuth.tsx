import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User, UserProfile, LoginCredentials, RegisterData, Experience, Education } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updateUser: (userData: Partial<User>) => void;
  addExperience: (exp: Experience) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: Education) => void;
  removeEducation: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'skillgrade-user';
const USERS_KEY = 'skillgrade-users';

// Demo users for testing
const demoUsers: User[] = [
  {
    id: 'user-001',
    email: 'demo@skillgrade.com',
    name: 'Alex Demo',
    role: 'USER',
    createdAt: new Date('2026-01-15'),
    profile: {
      headline: 'Freelance Copywriter & Content Creator',
      bio: 'Passionate about creating engaging content that drives results. Specialized in social media copy and email marketing. Always learning and growing!',
      status: 'open_to_work',
      location: 'San Francisco, CA',
      skills: ['Copywriting', 'Social Media', 'Email Marketing', 'Content Strategy', 'SEO'],
      experience: [
        {
          id: 'exp-001',
          title: 'Freelance Copywriter',
          company: 'Self-employed',
          location: 'Remote',
          startDate: '2024-01',
          current: true,
          description: 'Creating compelling copy for various clients across industries.'
        }
      ],
      education: [
        {
          id: 'edu-001',
          school: 'State University',
          degree: 'Bachelor of Arts',
          field: 'Communications',
          startDate: '2019',
          endDate: '2023'
        }
      ],
      socialLinks: {
        linkedin: 'https://linkedin.com/in/alexdemo',
        portfolio: 'https://alexdemo.com'
      }
    }
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser({
          ...parsed,
          createdAt: new Date(parsed.createdAt),
          profile: parsed.profile ? {
            ...parsed.profile,
            experience: parsed.profile.experience || [],
            education: parsed.profile.education || [],
            skills: parsed.profile.skills || [],
            socialLinks: parsed.profile.socialLinks || {}
          } : undefined
        });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    
    // Initialize demo users if not exists
    const storedUsers = localStorage.getItem(USERS_KEY);
    if (!storedUsers) {
      localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
    }
    
    setIsLoading(false);
  }, []);

  const saveUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  };

  const getUsers = (): User[] => {
    const stored = localStorage.getItem(USERS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    return demoUsers;
  };

  const saveUsers = (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = getUsers();
    const found = users.find(u => 
      u.email.toLowerCase() === credentials.email.toLowerCase()
    );
    
    if (found) {
      // In a real app, we'd verify password hash here
      // For demo, any password works for existing users
      const userWithDates = {
        ...found,
        createdAt: new Date(found.createdAt)
      };
      saveUser(userWithDates);
      return true;
    }
    
    return false;
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = getUsers();
    
    // Check if email exists
    if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return false;
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      role: 'USER',
      createdAt: new Date(),
      profile: {
        headline: '',
        bio: '',
        status: 'open_to_work',
        location: '',
        skills: [],
        experience: [],
        education: [],
        socialLinks: {}
      }
    };
    
    users.push(newUser);
    saveUsers(users);
    saveUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    if (!user) return;
    
    const updatedUser = {
      ...user,
      profile: {
        ...user.profile,
        ...profile,
        experience: user.profile?.experience || [],
        education: user.profile?.education || [],
        skills: user.profile?.skills || [],
        socialLinks: user.profile?.socialLinks || {}
      } as UserProfile
    };
    
    saveUser(updatedUser);
    
    // Also update in users list
    const users = getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = updatedUser;
      saveUsers(users);
    }
  };

  const updateUser = (userData: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...userData };
    saveUser(updatedUser);
    
    const users = getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = updatedUser;
      saveUsers(users);
    }
  };

  const addExperience = (exp: Experience) => {
    if (!user?.profile) return;
    
    const experience = [...(user.profile.experience || []), exp];
    updateProfile({ experience });
  };

  const removeExperience = (id: string) => {
    if (!user?.profile) return;
    
    const experience = (user.profile.experience || []).filter(e => e.id !== id);
    updateProfile({ experience });
  };

  const addEducation = (edu: Education) => {
    if (!user?.profile) return;
    
    const education = [...(user.profile.education || []), edu];
    updateProfile({ education });
  };

  const removeEducation = (id: string) => {
    if (!user?.profile) return;
    
    const education = (user.profile.education || []).filter(e => e.id !== id);
    updateProfile({ education });
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      updateUser,
      addExperience,
      removeExperience,
      addEducation,
      removeEducation
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
