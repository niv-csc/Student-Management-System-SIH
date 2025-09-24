import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  BookOpen, 
  Calendar, 
  ClipboardList, 
  BarChart3, 
  Settings,
  Bot,
  GraduationCap,
  LogOut,
  User
} from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";

type Role = 'student' | 'teacher' | 'parent' | 'admin';
type ActivePage = 'dashboard' | 'students' | 'teachers' | 'classes' | 'attendance' | 'assessments' | 'reports' | 'settings';

interface User {
  name: string;
  email: string;
  role: Role;
  childName?: string;
}

interface SidebarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  onOpenAIAssistant: () => void;
  user: User;
  onLogout: () => void;
}

export function Sidebar({ activePage, setActivePage, onOpenAIAssistant, user, onLogout }: SidebarProps) {
  // Role-based menu filtering
  const getMenuItems = () => {
    const allMenuItems = [
      { id: 'dashboard' as ActivePage, label: 'Dashboard', icon: LayoutDashboard, roles: ['student', 'teacher', 'parent', 'admin'] },
      { id: 'students' as ActivePage, label: 'Students', icon: Users, roles: ['teacher', 'admin'] },
      { id: 'teachers' as ActivePage, label: 'Teachers', icon: UserCheck, roles: ['admin'] },
      { id: 'classes' as ActivePage, label: 'Classes', icon: BookOpen, roles: ['teacher', 'admin'] },
      { id: 'attendance' as ActivePage, label: 'Attendance', icon: Calendar, roles: ['teacher', 'admin'] },
      { id: 'assessments' as ActivePage, label: 'Assessments', icon: ClipboardList, roles: ['teacher', 'admin'] },
      { id: 'reports' as ActivePage, label: 'Reports', icon: BarChart3, roles: ['teacher', 'parent', 'admin'] },
    ];
    
    return allMenuItems.filter(item => item.roles.includes(user.role));
  };

  const menuItems = getMenuItems();

  const getRoleBadgeColor = (role: Role) => {
    switch (role) {
      case 'student': return 'bg-blue-100 text-blue-800';
      case 'teacher': return 'bg-green-100 text-green-800';
      case 'parent': return 'bg-purple-100 text-purple-800';
      case 'admin': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border p-4 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-sidebar-foreground">Edu Manage</h1>
          <p className="text-xs text-sidebar-foreground/60">Smart Education Platform</p>
        </div>
      </div>

      {/* User Profile */}
      <div className="bg-sidebar-accent rounded-lg p-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sidebar-foreground truncate">{user.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={`text-xs px-2 py-0.5 ${getRoleBadgeColor(user.role)}`}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </Badge>
            </div>
          </div>
        </div>
        {user.role === 'parent' && user.childName && (
          <p className="text-xs text-sidebar-foreground/60 mt-2">Child: {user.childName}</p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activePage === item.id ? "default" : "ghost"}
              className="w-full justify-start gap-3 h-10"
              onClick={() => setActivePage(item.id)}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      <Separator className="my-4" />

      {/* AI Assistant */}
      <Button
        variant="outline"
        className="w-full justify-start gap-3 h-10 mb-2"
        onClick={onOpenAIAssistant}
      >
        <Bot className="w-4 h-4" />
        AI Assistant
      </Button>

      {/* Settings */}
      <Button
        variant={activePage === 'settings' ? "default" : "ghost"}
        className="w-full justify-start gap-3 h-10 mb-2"
        onClick={() => setActivePage('settings')}
      >
        <Settings className="w-4 h-4" />
        Settings
      </Button>

      <Separator className="my-2" />

      {/* Logout */}
      <Button
        variant="ghost"
        className="w-full justify-start gap-3 h-10 text-red-600 hover:text-red-700 hover:bg-red-50"
        onClick={onLogout}
      >
        <LogOut className="w-4 h-4" />
        Logout
      </Button>
    </div>
  );
}