import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { 
  Users, 
  GraduationCap, 
  Building, 
  Calendar, 
  DollarSign,
  TrendingUp,
  UserCheck,
  Bell, 
  Settings, 
  BarChart3, 
  Brain,
  Shield,
  FileText,
  Home,
  Clock,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  Award,
  BookOpen
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

const enrollmentData = [
  { month: 'Jan', students: 1420 },
  { month: 'Feb', students: 1445 },
  { month: 'Mar', students: 1432 },
  { month: 'Apr', students: 1467 },
  { month: 'May', students: 1489 },
  { month: 'Jun', students: 1502 }
];

const gradeDistribution = [
  { grade: 'Grade 6', students: 180 },
  { grade: 'Grade 7', students: 165 },
  { grade: 'Grade 8', students: 172 },
  { grade: 'Grade 9', students: 168 },
  { grade: 'Grade 10', students: 185 },
  { grade: 'Grade 11', students: 178 },
  { grade: 'Grade 12', students: 156 }
];

const revenueData = [
  { name: 'Tuition', value: 65, amount: 487500, color: '#3b82f6' },
  { name: 'Activities', value: 20, amount: 150000, color: '#10b981' },
  { name: 'Transport', value: 10, amount: 75000, color: '#f59e0b' },
  { name: 'Other', value: 5, amount: 37500, color: '#8b5cf6' }
];

const performanceData = [
  { month: 'Jan', average: 78, attendance: 92 },
  { month: 'Feb', average: 81, attendance: 89 },
  { month: 'Mar', average: 83, attendance: 94 },
  { month: 'Apr', average: 85, attendance: 91 },
  { month: 'May', average: 87, attendance: 93 },
  { month: 'Jun', average: 89, attendance: 95 }
];

interface AdminDashboardProps {
  adminName: string;
  onOpenAIAssistant: () => void;
}

export function AdminDashboard({ adminName, onOpenAIAssistant }: AdminDashboardProps) {
  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Welcome, {adminName}!</h1>
          <p className="text-muted-foreground">Comprehensive school management dashboard</p>
        </div>
        <Button onClick={onOpenAIAssistant} className="bg-gradient-to-r from-orange-600 to-red-600">
          <Brain className="h-4 w-4 mr-2" />
          AI Admin Assistant
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold text-blue-600">1,502</p>
                <p className="text-xs text-green-600">+13 this month</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Teachers</p>
                <p className="text-2xl font-bold text-green-600">87</p>
                <p className="text-xs text-green-600">+2 this month</p>
              </div>
              <GraduationCap className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold text-purple-600">$750K</p>
                <p className="text-xs text-green-600">+8.5% vs last month</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Attendance</p>
                <p className="text-2xl font-bold text-orange-600">95%</p>
                <p className="text-xs text-green-600">+2% vs last month</p>
              </div>
              <CheckCircle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Enrollment Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Student Enrollment & Performance Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="average" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Avg Performance" />
                <Area type="monotone" dataKey="attendance" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} name="Attendance %" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Administrative Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start">
              <UserCheck className="h-4 w-4 mr-2" />
              Manage Admissions
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Home className="h-4 w-4 mr-2" />
              Hostel Allocation
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <DollarSign className="h-4 w-4 mr-2" />
              Teacher Salaries
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Events
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Bell className="h-4 w-4 mr-2" />
              Send Announcements
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Reports
            </Button>
          </CardContent>
        </Card>

        {/* Grade Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Student Distribution by Grade
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Revenue Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={revenueData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    dataKey="value"
                  >
                    {revenueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {revenueData.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="font-semibold">${item.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Admissions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5" />
              Recent Admissions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="font-medium">Emma Johnson</p>
                <p className="text-sm text-muted-foreground">Grade 9 - Applied June 15</p>
              </div>
              <Badge variant="secondary">Approved</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="font-medium">Michael Chen</p>
                <p className="text-sm text-muted-foreground">Grade 11 - Applied June 14</p>
              </div>
              <Badge variant="outline">Pending</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <p className="font-medium">Sarah Williams</p>
                <p className="text-sm text-muted-foreground">Grade 7 - Applied June 13</p>
              </div>
              <Badge variant="secondary">Approved</Badge>
            </div>
            <Button className="w-full" size="sm">
              <UserCheck className="h-4 w-4 mr-2" />
              Manage All Admissions
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* School Alerts & Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              System Alerts & Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium text-red-900">Payment Overdue Alert</p>
                  <p className="text-sm text-red-700">15 students have pending fee payments for over 30 days</p>
                  <p className="text-xs text-red-600">Requires immediate attention</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-900">Teacher Shortage</p>
                  <p className="text-sm text-yellow-700">Physics department needs 2 additional teachers for next semester</p>
                  <p className="text-xs text-yellow-600">Plan recruitment accordingly</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">System Maintenance</p>
                  <p className="text-sm text-blue-700">Scheduled maintenance on Saturday 2:00 AM - 4:00 AM</p>
                  <p className="text-xs text-blue-600">All users will be notified</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-green-900">Accreditation Update</p>
                  <p className="text-sm text-green-700">Successfully renewed state education board certification</p>
                  <p className="text-xs text-green-600">Valid until 2027</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Institutional Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI-Powered Institutional Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">🎯 Performance Prediction</h4>
                <p className="text-sm text-blue-700">
                  Based on current trends, overall school performance is projected to improve by 12% this semester.
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">💡 Resource Optimization</h4>
                <p className="text-sm text-green-700">
                  Laboratory utilization is 23% below optimal. Consider scheduling more practical sessions.
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <h4 className="font-medium text-purple-900 mb-2">📈 Enrollment Forecast</h4>
                <p className="text-sm text-purple-700">
                  Expected 8% increase in enrollment next year. Prepare infrastructure for 1,620+ students.
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
                <h4 className="font-medium text-orange-900 mb-2">🎓 Teacher Effectiveness</h4>
                <p className="text-sm text-orange-700">
                  Top-performing teachers show 34% better results. Share best practices school-wide.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Experimental Modules Preview */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-900">
            <Brain className="h-5 w-5" />
            🚀 Experimental AI Modules (Beta)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Quantum Student System", desc: "Probability-based academic forecasting", icon: "⚛️" },
              { name: "Metacognitive Ecosystem", desc: "Holistic student wellness tracking", icon: "🧠" },
              { name: "Spacetime Scheduler", desc: "Chronotype-optimized timetabling", icon: "🕰️" },
              { name: "Holographic Profiles", desc: "Complete learner modeling from minimal data", icon: "🔮" }
            ].map((module, index) => (
              <div key={index} className="p-4 bg-white/80 rounded-lg border border-purple-200">
                <div className="text-2xl mb-2">{module.icon}</div>
                <h4 className="font-medium text-purple-900 mb-1">{module.name}</h4>
                <p className="text-xs text-purple-700">{module.desc}</p>
                <Button size="sm" variant="outline" className="mt-2 w-full border-purple-300 text-purple-700">
                  Explore
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}