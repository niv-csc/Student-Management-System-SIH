import { useState } from "react";
import { RoleSelector } from "./components/RoleSelector";
import { RoleLogin } from "./components/RoleLogin";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ParentDashboard } from "./components/ParentDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Students } from "./components/Students";
import { Teachers } from "./components/Teachers";
import { Classes } from "./components/Classes";
import { Attendance } from "./components/Attendance";
import { Assessments } from "./components/Assessments";
import { Reports } from "./components/Reports";
import { Settings } from "./components/Settings";
import { AIAssistantPanel } from "./components/AIAssistantPanel";
import { Toaster } from "./components/ui/sonner";

type Role = 'student' | 'teacher' | 'parent' | 'admin';
type AuthState = 'role-selection' | 'login' | 'authenticated';
type ActivePage = 'dashboard' | 'students' | 'teachers' | 'classes' | 'attendance' | 'assessments' | 'reports' | 'settings';

interface User {
  name: string;
  email: string;
  role: Role;
  childName?: string; // For parents
}

export default function App() {
  const [authState, setAuthState] = useState<AuthState>('role-selection');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setAuthState('login');
  };

  const handleLogin = (credentials: { email: string; password: string; role: string }) => {
    // Mock authentication - in real app, this would validate against backend
    const mockUsers = {
      student: { name: 'Alex Johnson', email: credentials.email, role: 'student' as Role },
      teacher: { name: 'Dr. Sarah Wilson', email: credentials.email, role: 'teacher' as Role },
      parent: { name: 'Michael Davis', email: credentials.email, role: 'parent' as Role, childName: 'Emma Davis' },
      admin: { name: 'Robert Anderson', email: credentials.email, role: 'admin' as Role }
    };

    setUser(mockUsers[credentials.role as Role]);
    setAuthState('authenticated');
  };

  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setAuthState('role-selection');
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedRole(null);
    setAuthState('role-selection');
    setActivePage('dashboard');
  };

  const renderRoleDashboard = () => {
    if (!user) return null;

    switch (user.role) {
      case 'student':
        return (
          <StudentDashboard 
            studentName={user.name}
            onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
          />
        );
      case 'teacher':
        return (
          <TeacherDashboard 
            teacherName={user.name}
            onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
          />
        );
      case 'parent':
        return (
          <ParentDashboard 
            parentName={user.name}
            childName={user.childName || 'Your Child'}
            onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
          />
        );
      case 'admin':
        return (
          <AdminDashboard 
            adminName={user.name}
            onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
          />
        );
      default:
        return <Dashboard />;
    }
  };

  const renderActivePage = () => {
    if (activePage === 'dashboard') {
      return renderRoleDashboard();
    }

    switch (activePage) {
      case 'students':
        return <Students />;
      case 'teachers':
        return <Teachers />;
      case 'classes':
        return <Classes />;
      case 'attendance':
        return <Attendance />;
      case 'assessments':
        return <Assessments />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return renderRoleDashboard();
    }
  };

  // Show role selection screen
  if (authState === 'role-selection') {
    return (
      <>
        <RoleSelector onRoleSelect={handleRoleSelect} />
        <Toaster />
      </>
    );
  }

  // Show login screen
  if (authState === 'login' && selectedRole) {
    return (
      <>
        <RoleLogin 
          role={selectedRole}
          onLogin={handleLogin}
          onBack={handleBackToRoleSelection}
        />
        <Toaster />
      </>
    );
  }

  // Show authenticated app
  if (authState === 'authenticated' && user) {
    return (
      <div className="min-h-screen bg-background flex">
        <Sidebar 
          activePage={activePage} 
          setActivePage={setActivePage}
          onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
          user={user}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-auto">
          {renderActivePage()}
        </main>
        <AIAssistantPanel 
          isOpen={isAIAssistantOpen}
          onClose={() => setIsAIAssistantOpen(false)}
          currentModule={activePage}
        />
        <Toaster />
      </div>
    );
  }

  return null;
}