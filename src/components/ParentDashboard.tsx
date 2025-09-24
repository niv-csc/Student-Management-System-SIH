import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  User, 
  BookOpen, 
  Calendar, 
  CreditCard, 
  Download,
  Mail,
  Phone,
  Bell, 
  Award, 
  BarChart3, 
  Brain,
  MessageSquare,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  DollarSign,
  TrendingUp,
  Star,
  Users,
  Camera,
  Shield,
  Heart,
  Bus,
  Home,
  Target,
  PlayCircle,
  Eye,
  ChevronRight,
  MapPin,
  Zap,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  PlusCircle,
  Settings,
  Video,
  Newspaper,
  Building
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const childProgressData = [
  { month: 'Jan', math: 78, science: 82, english: 85, overall: 82 },
  { month: 'Feb', math: 82, science: 85, english: 87, overall: 85 },
  { month: 'Mar', math: 85, science: 88, english: 89, overall: 87 },
  { month: 'Apr', math: 88, science: 90, english: 86, overall: 88 },
  { month: 'May', math: 90, science: 93, english: 88, overall: 90 },
  { month: 'Jun', math: 92, science: 95, english: 91, overall: 93 }
];

const attendanceData = [
  { month: 'Jan', attendance: 95, target: 90 },
  { month: 'Feb', attendance: 92, target: 90 },
  { month: 'Mar', attendance: 98, target: 90 },
  { month: 'Apr', attendance: 94, target: 90 },
  { month: 'May', attendance: 97, target: 90 },
  { month: 'Jun', attendance: 96, target: 90 }
];

const feeBreakdownData = [
  { name: 'Tuition', value: 60, amount: 1080, color: '#3b82f6' },
  { name: 'Activities', value: 20, amount: 360, color: '#10b981' },
  { name: 'Transport', value: 15, amount: 270, color: '#f59e0b' },
  { name: 'Other', value: 5, amount: 90, color: '#8b5cf6' }
];

const skillsAssessment = [
  { skill: 'Mathematics', A: 92, fullMark: 100 },
  { skill: 'Science', A: 89, fullMark: 100 },
  { skill: 'English', A: 85, fullMark: 100 },
  { skill: 'Social Skills', A: 78, fullMark: 100 },
  { skill: 'Sports', A: 88, fullMark: 100 },
  { skill: 'Arts', A: 82, fullMark: 100 },
];

const behaviorData = [
  { month: 'Jan', behavior: 4.2, discipline: 4.0 },
  { month: 'Feb', behavior: 4.3, discipline: 4.2 },
  { month: 'Mar', behavior: 4.5, discipline: 4.3 },
  { month: 'Apr', behavior: 4.4, discipline: 4.1 },
  { month: 'May', behavior: 4.6, discipline: 4.4 },
  { month: 'Jun', behavior: 4.7, discipline: 4.5 }
];

interface ParentDashboardProps {
  parentName: string;
  childName: string;
  onOpenAIAssistant: () => void;
}

export function ParentDashboard({ parentName, childName, onOpenAIAssistant }: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Welcome, {parentName}!</h1>
          <p className="text-muted-foreground">Monitor {childName}'s comprehensive academic journey</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={onOpenAIAssistant} className="bg-gradient-to-r from-purple-600 to-blue-600">
            <Brain className="h-4 w-4 mr-2" />
            AI Parent Assistant
          </Button>
          <Button variant="outline">
            <Bell className="h-4 w-4 mr-2" />
            Alerts
            <Badge className="ml-2 bg-red-500">2</Badge>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall GPA</p>
                <p className="text-2xl font-bold text-blue-600">3.9</p>
              </div>
              <Star className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Attendance</p>
                <p className="text-2xl font-bold text-green-600">96%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Class Rank</p>
                <p className="text-2xl font-bold text-purple-600">3rd</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Behavior Score</p>
                <p className="text-2xl font-bold text-indigo-600">4.7/5</p>
              </div>
              <Heart className="h-8 w-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Fees</p>
                <p className="text-2xl font-bold text-orange-600">$450</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Activities</p>
                <p className="text-2xl font-bold text-pink-600">5</p>
              </div>
              <Users className="h-8 w-8 text-pink-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="academics">Academics</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Academic Performance Trend */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  {childName}'s Academic Performance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={childProgressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="math" stroke="#3b82f6" strokeWidth={2} name="Mathematics" />
                    <Line type="monotone" dataKey="science" stroke="#10b981" strokeWidth={2} name="Science" />
                    <Line type="monotone" dataKey="english" stroke="#f59e0b" strokeWidth={2} name="English" />
                    <Line type="monotone" dataKey="overall" stroke="#8b5cf6" strokeWidth={3} name="Overall" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Child Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Student Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                    {childName.charAt(0)}
                  </div>
                  <h3 className="font-semibold text-lg">{childName}</h3>
                  <p className="text-sm text-muted-foreground">Grade 12 - Science Stream</p>
                  <Badge className="mt-2">Honor Roll Student</Badge>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Student ID</span>
                    <span className="text-sm font-medium">STU2024001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Class Teacher</span>
                    <span className="text-sm font-medium">Mrs. Johnson</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Section</span>
                    <span className="text-sm font-medium">A</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Roll Number</span>
                    <span className="text-sm font-medium">15</span>
                  </div>
                </div>
                <div className="pt-2 space-y-2">
                  <Button className="w-full" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Message Teacher
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    <Video className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Skills Assessment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Skills Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={skillsAssessment}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="skill" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar name="Skills" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Attendance Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Attendance Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="attendance" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Current Month</span>
                    <span className="font-semibold text-green-600">96%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Year Average</span>
                    <span className="font-semibold">95.3%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Absent Days</span>
                    <span className="font-semibold text-red-600">7</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Behavior & Discipline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Behavior & Discipline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={behaviorData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[3.5, 5]} />
                    <Tooltip />
                    <Area type="monotone" dataKey="behavior" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} name="Behavior" />
                    <Area type="monotone" dataKey="discipline" stackId="2" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.6} name="Discipline" />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Behavior Score</span>
                    <span className="font-semibold text-purple-600">4.7/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Discipline Score</span>
                    <span className="font-semibold text-cyan-600">4.5/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Class Ranking</span>
                    <span className="font-semibold text-green-600">Top 10%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Updates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Recent Updates & Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Excellent Performance</p>
                      <p className="text-sm text-muted-foreground">Scored 95% in Mathematics test</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Award className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Achievement Unlocked</p>
                      <p className="text-sm text-muted-foreground">Perfect attendance badge earned</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                    <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Upcoming Event</p>
                      <p className="text-sm text-muted-foreground">Parent-teacher meeting scheduled</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Teacher Message</p>
                      <p className="text-sm text-muted-foreground">Great progress in Science projects</p>
                      <p className="text-xs text-muted-foreground">5 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Outstanding Fees
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Download Report Card
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message Class Teacher
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Parent Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Bus className="h-4 w-4 mr-2" />
                  Track School Transport
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Camera className="h-4 w-4 mr-2" />
                  View School Photos
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Academics Tab */}
        <TabsContent value="academics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Subject-wise Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Subject-wise Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { subject: 'Mathematics', current: 92, previous: 88, grade: 'A+' },
                    { subject: 'Physics', current: 89, previous: 85, grade: 'A' },
                    { subject: 'Chemistry', current: 87, previous: 82, grade: 'A' },
                    { subject: 'Biology', current: 94, previous: 90, grade: 'A+' },
                    { subject: 'English', current: 85, previous: 83, grade: 'A' },
                    { subject: 'Computer Science', current: 96, previous: 93, grade: 'A+' }
                  ].map((subject) => (
                    <div key={subject.subject} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{subject.subject}</span>
                          <Badge variant="secondary" className="ml-2">{subject.grade}</Badge>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold">{subject.current}%</span>
                          <span className={`text-sm ml-2 ${subject.current > subject.previous ? 'text-green-600' : 'text-red-600'}`}>
                            {subject.current > subject.previous ? '+' : ''}{subject.current - subject.previous}
                          </span>
                        </div>
                      </div>
                      <Progress value={subject.current} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Test & Assignment Scores */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5" />
                  Recent Test & Assignment Scores
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { test: 'Mathematics Quiz #5', score: 95, maxScore: 100, date: 'June 10', status: 'Excellent' },
                  { test: 'Physics Lab Report', score: 88, maxScore: 100, date: 'June 8', status: 'Good' },
                  { test: 'Chemistry Mid-term', score: 92, maxScore: 100, date: 'June 5', status: 'Excellent' },
                  { test: 'English Essay', score: 85, maxScore: 100, date: 'June 3', status: 'Good' },
                  { test: 'Biology Project', score: 97, maxScore: 100, date: 'May 30', status: 'Outstanding' }
                ].map((test, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium">{test.test}</p>
                      <p className="text-sm text-muted-foreground">{test.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{test.score}/{test.maxScore}</p>
                      <Badge className={
                        test.status === 'Outstanding' ? 'bg-purple-100 text-purple-800' :
                        test.status === 'Excellent' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }>
                        {test.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Homework & Assignments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Homework & Assignment Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { assignment: 'Mathematics Problem Set #12', dueDate: 'June 15', status: 'Submitted', grade: 'A' },
                  { assignment: 'Physics Lab Analysis', dueDate: 'June 18', status: 'In Progress', grade: '-' },
                  { assignment: 'Chemistry Research Paper', dueDate: 'June 20', status: 'Assigned', grade: '-' },
                  { assignment: 'English Literature Review', dueDate: 'June 22', status: 'Assigned', grade: '-' }
                ].map((assignment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium">{assignment.assignment}</p>
                      <p className="text-sm text-muted-foreground">Due: {assignment.dueDate}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <Badge className={
                        assignment.status === 'Submitted' ? 'bg-green-100 text-green-800' :
                        assignment.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }>
                        {assignment.status}
                      </Badge>
                      {assignment.grade !== '-' && (
                        <p className="text-sm font-semibold">Grade: {assignment.grade}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Exams */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Exams & Tests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { exam: 'Mathematics Final Exam', date: 'June 25, 2024', time: '9:00 AM', room: 'Room 204', type: 'Final' },
                  { exam: 'Physics Practical Exam', date: 'June 27, 2024', time: '2:00 PM', room: 'Lab 1', type: 'Practical' },
                  { exam: 'Chemistry Theory Test', date: 'June 30, 2024', time: '10:00 AM', room: 'Room 301', type: 'Theory' },
                  { exam: 'Biology Unit Test', date: 'July 2, 2024', time: '11:00 AM', room: 'Room 205', type: 'Unit Test' }
                ].map((exam, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {new Date(exam.date).getDate()}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{exam.exam}</p>
                      <p className="text-sm text-muted-foreground">{exam.date} • {exam.time}</p>
                      <p className="text-sm text-muted-foreground">{exam.room}</p>
                    </div>
                    <Badge variant="outline">{exam.type}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Attendance Tab */}
        <TabsContent value="attendance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {childName}'s Attendance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={3} name="Attendance %" />
                    <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Target %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>School Days</span>
                  <span className="font-semibold">22</span>
                </div>
                <div className="flex justify-between">
                  <span>Present</span>
                  <span className="font-semibold text-green-600">21</span>
                </div>
                <div className="flex justify-between">
                  <span>Absent</span>
                  <span className="font-semibold text-red-600">1</span>
                </div>
                <div className="flex justify-between">
                  <span>Late Arrivals</span>
                  <span className="font-semibold text-yellow-600">2</span>
                </div>
                <div className="flex justify-between">
                  <span>Early Dismissals</span>
                  <span className="font-semibold text-blue-600">0</span>
                </div>
                <div className="flex justify-between">
                  <span>Attendance Rate</span>
                  <span className="font-semibold text-green-600">95.5%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendance Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: 'Today', status: 'Present', time: '8:45 AM', note: 'On time' },
                  { date: 'June 11', status: 'Present', time: '8:30 AM', note: 'On time' },
                  { date: 'June 10', status: 'Late', time: '9:15 AM', note: 'Traffic delay' },
                  { date: 'June 9', status: 'Present', time: '8:40 AM', note: 'On time' },
                  { date: 'June 8', status: 'Absent', time: '-', note: 'Sick leave' },
                  { date: 'June 7', status: 'Present', time: '8:35 AM', note: 'On time' }
                ].map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{record.date}</p>
                      <p className="text-sm text-muted-foreground">{record.note}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={
                        record.status === 'Present' ? 'bg-green-100 text-green-800' :
                        record.status === 'Late' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }>
                        {record.status}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">{record.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Fees Tab */}
        <TabsContent value="fees" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Fee Breakdown & Payment Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={feeBreakdownData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {feeBreakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {feeBreakdownData.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: item.color }}></div>
                          <span className="text-sm">{item.name}</span>
                        </div>
                        <span className="font-semibold">${item.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Annual Fees</span>
                    <span className="font-semibold">$1,800</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-green-600">Amount Paid</span>
                    <span className="font-semibold text-green-600">$1,350</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-600">Outstanding</span>
                    <span className="font-semibold text-orange-600">$450</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Next Due Date</span>
                    <span className="font-semibold text-red-600">June 30, 2024</span>
                  </div>
                </div>
                <Progress value={75} className="h-3" />
                <p className="text-sm text-muted-foreground text-center">75% of annual fees paid</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: 'May 15, 2024', amount: '$450', status: 'Paid', method: 'Online Banking', receipt: 'REC001' },
                  { date: 'Mar 15, 2024', amount: '$450', status: 'Paid', method: 'Credit Card', receipt: 'REC002' },
                  { date: 'Jan 15, 2024', amount: '$450', status: 'Paid', method: 'Bank Transfer', receipt: 'REC003' },
                  { date: 'Dec 15, 2023', amount: '$450', status: 'Paid', method: 'Online Banking', receipt: 'REC004' }
                ].map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{payment.amount}</p>
                      <p className="text-sm text-muted-foreground">{payment.date}</p>
                      <p className="text-sm text-muted-foreground">{payment.method}</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800 mb-1">{payment.status}</Badge>
                      <p className="text-xs text-muted-foreground">{payment.receipt}</p>
                      <Button size="sm" variant="outline" className="mt-1">
                        <Download className="h-3 w-3 mr-1" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Outstanding Amount ($450)
                </Button>
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Fee Statement
                </Button>
                <Button variant="outline" className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  View Fee Structure
                </Button>
                <Button variant="outline" className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Payment Reminder
                </Button>
                <Button variant="outline" className="w-full">
                  <Settings className="h-4 w-4 mr-2" />
                  Set Up Auto-Pay
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Behavior Tab */}
        <TabsContent value="behavior" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Behavior & Discipline Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={behaviorData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[3.5, 5]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="behavior" stroke="#8b5cf6" strokeWidth={3} name="Behavior Score" />
                    <Line type="monotone" dataKey="discipline" stroke="#06b6d4" strokeWidth={3} name="Discipline Score" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Behavior Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Overall Behavior Score</span>
                  <span className="font-semibold text-purple-600">4.7/5.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Discipline Score</span>
                  <span className="font-semibold text-cyan-600">4.5/5.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Class Participation</span>
                  <span className="font-semibold text-green-600">Excellent</span>
                </div>
                <div className="flex justify-between">
                  <span>Homework Submission</span>
                  <span className="font-semibold text-blue-600">95%</span>
                </div>
                <div className="flex justify-between">
                  <span>Punctuality</span>
                  <span className="font-semibold text-green-600">Excellent</span>
                </div>
                <div className="flex justify-between">
                  <span>Peer Interaction</span>
                  <span className="font-semibold text-purple-600">Very Good</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Teacher Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { 
                    teacher: 'Mrs. Johnson (Mathematics)', 
                    feedback: 'Excellent student with great problem-solving skills. Always participates actively in class discussions.',
                    rating: 5,
                    date: 'June 10, 2024'
                  },
                  { 
                    teacher: 'Dr. Smith (Physics)', 
                    feedback: 'Shows remarkable understanding of complex concepts. Lab work is outstanding.',
                    rating: 5,
                    date: 'June 8, 2024'
                  },
                  { 
                    teacher: 'Ms. Davis (Chemistry)', 
                    feedback: 'Consistent performer with good analytical skills. Could improve on presentation skills.',
                    rating: 4,
                    date: 'June 5, 2024'
                  }
                ].map((feedback, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-sm">{feedback.teacher}</p>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < feedback.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{feedback.feedback}</p>
                    <p className="text-xs text-muted-foreground">{feedback.date}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Disciplinary Records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-green-600 mb-2">Clean Record!</h3>
                  <p className="text-sm text-muted-foreground">
                    {childName} has no disciplinary issues this academic year.
                  </p>
                  <Badge className="mt-3 bg-green-100 text-green-800">Excellent Conduct</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Positive Recognition</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { recognition: 'Student of the Month', date: 'May 2024', teacher: 'Principal' },
                  { recognition: 'Best Team Player', date: 'April 2024', teacher: 'PE Teacher' },
                  { recognition: 'Academic Excellence', date: 'March 2024', teacher: 'Class Teacher' },
                  { recognition: 'Community Service Award', date: 'February 2024', teacher: 'Counselor' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                    <Award className="h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <p className="font-medium">{item.recognition}</p>
                      <p className="text-sm text-muted-foreground">by {item.teacher} • {item.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Activities Tab */}
        <TabsContent value="activities" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Extracurricular Activities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { activity: 'Science Club', role: 'President', hours: '15 hrs/month', performance: 'Excellent' },
                  { activity: 'Basketball Team', role: 'Team Captain', hours: '20 hrs/month', performance: 'Outstanding' },
                  { activity: 'Drama Society', role: 'Lead Actor', hours: '12 hrs/month', performance: 'Very Good' },
                  { activity: 'Debate Team', role: 'Vice Captain', hours: '8 hrs/month', performance: 'Excellent' },
                  { activity: 'Environmental Club', role: 'Member', hours: '6 hrs/month', performance: 'Good' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">{activity.activity}</p>
                      <p className="text-sm text-muted-foreground">Role: {activity.role}</p>
                      <p className="text-sm text-muted-foreground">Time commitment: {activity.hours}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">{activity.performance}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Events & Competitions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { event: 'Inter-school Science Fair', date: 'June 20, 2024', time: '9:00 AM', role: 'Participant' },
                  { event: 'Basketball Championship', date: 'June 25, 2024', time: '3:00 PM', role: 'Team Captain' },
                  { event: 'Drama Performance', date: 'July 1, 2024', time: '7:00 PM', role: 'Lead Actor' },
                  { event: 'State Debate Competition', date: 'July 5, 2024', time: '10:00 AM', role: 'Participant' },
                  { event: 'Environmental Awareness Week', date: 'July 10-16, 2024', time: 'All day', role: 'Organizer' }
                ].map((event, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-purple-600" />
                    <div className="flex-1">
                      <p className="font-medium">{event.event}</p>
                      <p className="text-sm text-muted-foreground">{event.date} • {event.time}</p>
                      <p className="text-sm text-muted-foreground">Role: {event.role}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Sports & Competition Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { competition: 'Regional Basketball Championship', position: '1st Place', date: 'May 2024', award: 'Gold Medal' },
                  { competition: 'Inter-school Science Olympiad', position: '2nd Place', date: 'April 2024', award: 'Silver Medal' },
                  { competition: 'State Drama Competition', position: '1st Place', date: 'March 2024', award: 'Best Actor' },
                  { competition: 'District Debate Championship', position: '3rd Place', date: 'February 2024', award: 'Bronze Medal' }
                ].map((comp, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="font-medium">{comp.competition}</p>
                      <p className="text-sm text-muted-foreground">{comp.date}</p>
                      <p className="text-sm text-muted-foreground">Award: {comp.award}</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">{comp.position}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Community Service & Leadership
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between mb-4">
                  <span>Total Service Hours</span>
                  <span className="font-semibold text-green-600">125 hours</span>
                </div>
                <Progress value={83} className="mb-4" />
                <p className="text-sm text-muted-foreground mb-4">83% of required service hours completed</p>
                
                {[
                  { service: 'Local Food Bank Volunteer', hours: '40 hours', period: 'Jan-May 2024' },
                  { service: 'Elementary School Tutoring', hours: '35 hours', period: 'Feb-Jun 2024' },
                  { service: 'Environmental Cleanup Drive', hours: '25 hours', period: 'Mar-Apr 2024' },
                  { service: 'Senior Care Home Visits', hours: '25 hours', period: 'Apr-May 2024' }
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">{service.service}</p>
                      <p className="text-sm text-muted-foreground">{service.period}</p>
                    </div>
                    <span className="font-semibold text-green-600">{service.hours}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Communication Tab */}
        <TabsContent value="communication" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Teacher Communication Hub
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { 
                    teacher: 'Mrs. Johnson (Class Teacher)',
                    subject: 'Mathematics & Homeroom',
                    lastMessage: 'Great progress in advanced calculus!',
                    time: '2 hours ago',
                    unread: 0
                  },
                  { 
                    teacher: 'Dr. Smith (Physics)',
                    subject: 'Physics',
                    lastMessage: 'Lab report feedback attached',
                    time: '1 day ago',
                    unread: 1
                  },
                  { 
                    teacher: 'Ms. Davis (Chemistry)',
                    subject: 'Chemistry',
                    lastMessage: 'Parent-teacher meeting scheduled',
                    time: '2 days ago',
                    unread: 0
                  },
                  { 
                    teacher: 'Mr. Wilson (English)',
                    subject: 'English Literature',
                    lastMessage: 'Essay grades are ready',
                    time: '3 days ago',
                    unread: 2
                  }
                ].map((teacher, index) => (
                  <div key={index} className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-blue-900">{teacher.teacher}</h4>
                        <p className="text-sm text-blue-700">{teacher.subject}</p>
                      </div>
                      {teacher.unread > 0 && (
                        <Badge className="bg-red-500">{teacher.unread}</Badge>
                      )}
                    </div>
                    <p className="text-sm text-blue-700 mb-3">{teacher.lastMessage}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-blue-600">{teacher.time}</span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Message
                        </Button>
                        <Button size="sm" variant="outline">
                          <Video className="h-3 w-3 mr-1" />
                          Meet
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  School Administration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Principal's Office</h4>
                  <p className="text-sm text-green-700 mb-3">Dr. Robert Anderson</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Mail className="h-3 w-3 mr-1" />
                      Email
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-medium text-purple-900 mb-2">School Counselor</h4>
                  <p className="text-sm text-purple-700 mb-3">Ms. Sarah Thompson</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Calendar className="h-3 w-3 mr-1" />
                      Book Session
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      Chat
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-medium text-orange-900 mb-2">Admissions Office</h4>
                  <p className="text-sm text-orange-700 mb-3">General Inquiries</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Phone className="h-3 w-3 mr-1" />
                      +1 (555) 123-0000
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Mail className="h-3 w-3 mr-1" />
                      Email
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-cyan-50 rounded-lg">
                  <h4 className="font-medium text-cyan-900 mb-2">Transport Department</h4>
                  <p className="text-sm text-cyan-700 mb-3">Bus Routes & Schedules</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Bus className="h-3 w-3 mr-1" />
                      Track Bus
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Parent Community
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <h4 className="font-medium text-indigo-900 mb-2">Grade 12 Parents Group</h4>
                  <p className="text-sm text-indigo-700 mb-3">45 members • 12 new messages</p>
                  <Button size="sm" className="w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Join Discussion
                  </Button>
                </div>

                <div className="p-4 bg-pink-50 rounded-lg">
                  <h4 className="font-medium text-pink-900 mb-2">PTA Committee</h4>
                  <p className="text-sm text-pink-700 mb-3">Next meeting: June 20, 2024</p>
                  <Button size="sm" className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    RSVP for Meeting
                  </Button>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2">Sports Parents Network</h4>
                  <p className="text-sm text-yellow-700 mb-3">Basketball team supporters</p>
                  <Button size="sm" className="w-full">
                    <Users className="h-4 w-4 mr-2" />
                    Connect with Parents
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Academic Updates</p>
                      <p className="text-sm text-muted-foreground">Grades, assignments, tests</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Attendance Alerts</p>
                      <p className="text-sm text-muted-foreground">Daily attendance notifications</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Fee Reminders</p>
                      <p className="text-sm text-muted-foreground">Payment due notifications</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Event Updates</p>
                      <p className="text-sm text-muted-foreground">School events and activities</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Disabled</Badge>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <Settings className="h-4 w-4 mr-2" />
                  Manage Preferences
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Academic Reports & Documents
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { 
                    document: 'Mid-term Report Card',
                    date: 'June 2024',
                    type: 'PDF',
                    size: '2.3 MB',
                    grade: 'A Average'
                  },
                  { 
                    document: 'Progress Report',
                    date: 'May 2024',
                    type: 'PDF',
                    size: '1.8 MB',
                    grade: 'Excellent'
                  },
                  { 
                    document: 'Annual Transcript',
                    date: 'Academic Year 2023-24',
                    type: 'PDF',
                    size: '3.1 MB',
                    grade: '3.9 GPA'
                  },
                  { 
                    document: 'Attendance Certificate',
                    date: 'May 2024',
                    type: 'PDF',
                    size: '0.5 MB',
                    grade: '96% Attendance'
                  }
                ].map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">{doc.document}</p>
                        <p className="text-sm text-muted-foreground">{doc.date} • {doc.type} • {doc.size}</p>
                        <p className="text-sm text-blue-600">{doc.grade}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Performance Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Academic Strengths</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Physics</span>
                      <span className="text-sm font-semibold text-green-600">95%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Computer Science</span>
                      <span className="text-sm font-semibold text-green-600">96%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Mathematics</span>
                      <span className="text-sm font-semibold text-green-600">92%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-2">Areas for Improvement</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">English Literature</span>
                      <span className="text-sm font-semibold text-yellow-600">85%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">History</span>
                      <span className="text-sm font-semibold text-yellow-600">83%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Recommendations</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Continue excelling in STEM subjects</li>
                    <li>• Focus on creative writing skills</li>
                    <li>• Consider advanced placement courses</li>
                    <li>• Maintain leadership activities</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Certificates & Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { certificate: 'Honor Roll Certificate', date: 'June 2024', issuer: 'School Administration' },
                  { certificate: 'Science Fair Winner', date: 'May 2024', issuer: 'Science Department' },
                  { certificate: 'Perfect Attendance Award', date: 'April 2024', issuer: 'Principal Office' },
                  { certificate: 'Community Service Recognition', date: 'March 2024', issuer: 'Student Council' },
                  { certificate: 'Academic Excellence Award', date: 'February 2024', issuer: 'School Board' }
                ].map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="font-medium">{cert.certificate}</p>
                        <p className="text-sm text-muted-foreground">{cert.date} • {cert.issuer}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  School Memories & Photo Gallery
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { album: 'Science Fair 2024', photos: 25, recent: 'May 15' },
                    { album: 'Basketball Championships', photos: 40, recent: 'May 20' },
                    { album: 'Graduation Ceremony Prep', photos: 18, recent: 'June 1' },
                    { album: 'Drama Performance', photos: 35, recent: 'April 28' }
                  ].map((album, index) => (
                    <div key={index} className="p-3 bg-purple-50 rounded-lg text-center">
                      <Camera className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <p className="font-medium text-sm">{album.album}</p>
                      <p className="text-xs text-muted-foreground">{album.photos} photos</p>
                      <p className="text-xs text-muted-foreground">{album.recent}</p>
                    </div>
                  ))}
                </div>
                <Button className="w-full">
                  <Camera className="h-4 w-4 mr-2" />
                  View All Photo Albums
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}