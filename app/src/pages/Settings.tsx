import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Sun, Moon, Monitor, User, Bell, Shield,
  ChevronRight, LogOut, Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';

export default function Settings() {
  const navigate = useNavigate();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      toast.info('Account deletion request submitted');
    }
  };

  const settingsSections = [
    {
      title: 'Appearance',
      items: [
        {
          icon: resolvedTheme === 'dark' ? Moon : Sun,
          label: 'Theme',
          description: `Currently ${resolvedTheme}`,
          action: (
            <div className="flex gap-1">
              <Button 
                variant={theme === 'light' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTheme('light')}
              >
                <Sun className="w-4 h-4" />
              </Button>
              <Button 
                variant={theme === 'dark' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTheme('dark')}
              >
                <Moon className="w-4 h-4" />
              </Button>
              <Button 
                variant={theme === 'system' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTheme('system')}
              >
                <Monitor className="w-4 h-4" />
              </Button>
            </div>
          )
        }
      ]
    },
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile Information',
          description: `${user?.name} • ${user?.email}`,
          action: (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/profile-setup')}
            >
              Edit
              <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          )
        },
        {
          icon: Bell,
          label: 'Notifications',
          description: 'Email and push notifications',
          action: (
            <Button variant="ghost" size="sm" onClick={() => toast.info('Coming soon!')}>
              Configure
              <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          )
        },
        {
          icon: Shield,
          label: 'Privacy & Security',
          description: 'Password and security settings',
          action: (
            <Button variant="ghost" size="sm" onClick={() => toast.info('Coming soon!')}>
              Manage
              <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          )
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard')}
            className="mb-6"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Dashboard
          </Button>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account and preferences
            </p>
          </div>

          {/* Settings Sections */}
          <div className="space-y-8">
            {settingsSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                  {section.title}
                </h2>
                <div className="neon-card bg-card/50 backdrop-blur overflow-hidden">
                  {section.items.map((item, index) => (
                    <div 
                      key={item.label}
                      className={`flex items-center justify-between p-4 ${
                        index !== section.items.length - 1 ? 'border-b border-border/50' : ''
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      {item.action}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Danger Zone */}
            <div>
              <h2 className="text-sm font-medium text-red-400 uppercase tracking-wider mb-4">
                Danger Zone
              </h2>
              <div className="neon-card bg-card/50 backdrop-blur overflow-hidden border-red-500/30">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                        <LogOut className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <p className="font-medium">Log Out</p>
                        <p className="text-sm text-muted-foreground">
                          Sign out of your account
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleLogout}
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                      Log Out
                    </Button>
                  </div>
                </div>
                <div className="border-t border-border/50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                        <Trash2 className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <p className="font-medium">Delete Account</p>
                        <p className="text-sm text-muted-foreground">
                          Permanently delete your account and data
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleDeleteAccount}
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>SkillGrade v1.0.0</p>
            <p className="mt-1">© 2026 SkillGrade. All rights reserved.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
