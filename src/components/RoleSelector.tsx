import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { GraduationCap, Users, User, Shield } from "lucide-react";

interface RoleSelectorProps {
  onRoleSelect: (role: 'student' | 'teacher' | 'parent' | 'admin') => void;
}

export function RoleSelector({ onRoleSelect }: RoleSelectorProps) {
  const roles = [
    {
      id: 'student' as const,
      title: 'Student',
      description: 'Access your academic records, attendance, fees, and more',
      icon: GraduationCap,
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      id: 'teacher' as const,
      title: 'Teacher',
      description: 'Manage classes, attendance, assessments, and student progress',
      icon: Users,
      color: 'bg-green-50 hover:bg-green-100 border-green-200',
      iconColor: 'text-green-600'
    },
    {
      id: 'parent' as const,
      title: 'Parent',
      description: 'Monitor your child\'s academic progress and school activities',
      icon: User,
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
      iconColor: 'text-purple-600'
    },
    {
      id: 'admin' as const,
      title: 'Admin',
      description: 'Comprehensive school management and administrative controls',
      icon: Shield,
      color: 'bg-orange-50 hover:bg-orange-100 border-orange-200',
      iconColor: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-primary rounded-full p-3 mr-4">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold text-primary">Edu Manage</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive Educational Management Platform with AI Integration
          </p>
          <p className="text-lg text-muted-foreground mt-2">
            Select your role to access your personalized dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const IconComponent = role.icon;
            return (
              <Card 
                key={role.id}
                className={`${role.color} border-2 transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer`}
                onClick={() => onRoleSelect(role.id)}
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className="bg-white rounded-full p-4 w-20 h-20 mx-auto flex items-center justify-center shadow-md">
                      <IconComponent className={`h-10 w-10 ${role.iconColor}`} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-primary">{role.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {role.description}
                  </p>
                  <Button 
                    className="w-full"
                    variant="default"
                  >
                    Login as {role.title}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Powered by AI • Secure • Responsive • Comprehensive
          </p>
        </div>
      </div>
    </div>
  );
}