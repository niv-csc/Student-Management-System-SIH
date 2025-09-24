import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { ArrowLeft, GraduationCap, Users, User, Shield, Eye, EyeOff } from "lucide-react";

interface RoleLoginProps {
  role: 'student' | 'teacher' | 'parent' | 'admin';
  onLogin: (credentials: { email: string; password: string; role: string }) => void;
  onBack: () => void;
}

export function RoleLogin({ role, onLogin, onBack }: RoleLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [robotCheck, setRobotCheck] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const roleConfig = {
    student: {
      title: 'Student Login',
      icon: GraduationCap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Access your academic dashboard'
    },
    teacher: {
      title: 'Teacher Login',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Manage your classes and students'
    },
    parent: {
      title: 'Parent Login',
      icon: User,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Monitor your child\'s progress'
    },
    admin: {
      title: 'Administrator Login',
      icon: Shield,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'School management dashboard'
    }
  };

  const config = roleConfig[role];
  const IconComponent = config.icon;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !robotCheck) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    onLogin({ email, password, role });
    setIsLoading(false);
  };

  return (
    <div className={`min-h-screen ${config.bgColor} flex items-center justify-center p-4`}>
      <div className="w-full max-w-md">
        <Button
          variant="outline"
          onClick={onBack}
          className="mb-6 bg-white"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Role Selection
        </Button>

        <Card className="bg-white shadow-xl border-0">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <div className={`${config.bgColor} rounded-full p-3`}>
                <IconComponent className={`h-8 w-8 ${config.color}`} />
              </div>
            </div>
            <CardTitle className="text-2xl">{config.title}</CardTitle>
            <p className="text-muted-foreground">{config.description}</p>
          </CardHeader>
          
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-input-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-input-background pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="robot-check"
                  checked={robotCheck}
                  onCheckedChange={(checked) => setRobotCheck(checked as boolean)}
                />
                <Label htmlFor="robot-check" className="text-sm">
                  I'm not a robot
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!email || !password || !robotCheck || isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <Button variant="link" className="text-sm">
                Forgot your password?
              </Button>
              <p className="text-xs text-muted-foreground">
                Having trouble signing in? Contact your administrator
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Edu Manage © 2024 • Secure Login
          </p>
        </div>
      </div>
    </div>
  );
}