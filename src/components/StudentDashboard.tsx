import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  BookOpen, 
  Calendar, 
  CreditCard, 
  User, 
  Home, 
  Bell, 
  Award, 
  FileText, 
  Brain,
  Download,
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Bus,
  Heart,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Camera,
  MessageSquare,
  Star,
  Target,
  TrendingUp,
  BookmarkIcon,
  PlayCircle,
  Users,
  Shield,
  Zap,
  ChevronRight,
  Eye,
  PlusCircle,
  CalendarDays,
  ClipboardList,
  Library
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const attendanceData = [
  { month: 'Jan', attendance: 95, target: 90 },
  { month: 'Feb', attendance: 92, target: 90 },
  { month: 'Mar', attendance: 98, target: 90 },
  { month: 'Apr', attendance: 94, target: 90 },
  { month: 'May', attendance: 97, target: 90 },
  { month: 'Jun', attendance: 96, target: 90 }
];

const academicData = [
  { subject: 'Mathematics', marks: 85, grade: 'A', credits: 4 },
  { subject: 'Physics', marks: 92, grade: 'A+', credits: 4 },
  { subject: 'Chemistry', marks: 88, grade: 'A', credits: 4 },
  { subject: 'Biology', marks: 94, grade: 'A+', credits: 4 },
  { subject: 'English', marks: 89, grade: 'A', credits: 3 },
  { subject: 'Computer Science', marks: 96, grade: 'A+', credits: 3 }
];

const progressData = [
  { month: 'Jan', gpa: 3.4 },
  { month: 'Feb', gpa: 3.6 },
  { month: 'Mar', gpa: 3.7 },
  { month: 'Apr', gpa: 3.8 },
  { month: 'May', gpa: 3.9 },
  { month: 'Jun', gpa: 4.0 }
];

const skillsData = [
  { skill: 'Mathematics', A: 92, fullMark: 100 },
  { skill: 'Science', A: 89, fullMark: 100 },
  { skill: 'English', A: 85, fullMark: 100 },
  { skill: 'Arts', A: 78, fullMark: 100 },
  { skill: 'Sports', A: 88, fullMark: 100 },
  { skill: 'Leadership', A: 82, fullMark: 100 },
];

const feeData = [
  { name: 'Paid', value: 75, color: '#22c55e', amount: 1350 },
  { name: 'Pending', value: 25, color: '#f59e0b', amount: 450 }
];

const libraryData = [
  { category: 'Fiction', books: 5, color: '#3b82f6' },
  { category: 'Science', books: 8, color: '#10b981' },
  { category: 'Mathematics', books: 3, color: '#f59e0b' },
  { category: 'History', books: 2, color: '#8b5cf6' }
];

const weeklySchedule = [
  { day: 'Monday', periods: [
    { time: '9:00-10:00', subject: 'Mathematics', teacher: 'Mr. Smith', room: '204' },
    { time: '10:00-11:00', subject: 'Physics', teacher: 'Dr. Johnson', room: 'Lab 1' },
    { time: '11:30-12:30', subject: 'Chemistry', teacher: 'Ms. Davis', room: 'Lab 2' },
    { time: '1:30-2:30', subject: 'English', teacher: 'Mrs. Wilson', room: '301' }
  ]},
  { day: 'Tuesday', periods: [
    { time: '9:00-10:00', subject: 'Biology', teacher: 'Dr. Brown', room: 'Lab 3' },
    { time: '10:00-11:00', subject: 'Computer Science', teacher: 'Mr. Taylor', room: 'CS Lab' },
    { time: '11:30-12:30', subject: 'Mathematics', teacher: 'Mr. Smith', room: '204' },
    { time: '1:30-2:30', subject: 'Physical Education', teacher: 'Coach Lee', room: 'Gym' }
  ]}
];

interface StudentDashboardProps {
  studentName: string;
  onOpenAIAssistant: () => void;
}

export function StudentDashboard({ studentName, onOpenAIAssistant }: StudentDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Welcome back, {studentName}!</h1>
          <p className="text-muted-foreground">Your comprehensive academic dashboard</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={onOpenAIAssistant} className="bg-gradient-to-r from-blue-600 to-purple-600">
            <Brain className="h-4 w-4 mr-2" />
            AI Assistant
          </Button>
          <Button variant="outline">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
            <Badge className="ml-2 bg-red-500">3</Badge>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current GPA</p>
                <p className="text-2xl font-bold text-blue-600">4.0</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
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
                <p className="text-sm text-muted-foreground">Assignments</p>
                <p className="text-2xl font-bold text-purple-600">8/10</p>
              </div>
              <ClipboardList className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Library Books</p>
                <p className="text-2xl font-bold text-indigo-600">5</p>
              </div>
              <Library className="h-8 w-8 text-indigo-600" />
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
                <p className="text-sm text-muted-foreground">Class Rank</p>
                <p className="text-2xl font-bold text-pink-600">3rd</p>
              </div>
              <Award className="h-8 w-8 text-pink-600" />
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
          <TabsTrigger value="library">Library</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Academic Progress */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Academic Progress Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 4]} />
                    <Tooltip />
                    <Area type="monotone" dataKey="gpa" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Skills Radar */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Skills Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={skillsData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="skill" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar name="Skills" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Today's Classes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {weeklySchedule[0].periods.slice(0, 3).map((period, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="text-sm text-blue-600 font-medium min-w-0">
                      {period.time}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{period.subject}</p>
                      <p className="text-sm text-muted-foreground">{period.teacher} • {period.room}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <CalendarDays className="h-4 w-4 mr-2" />
                  View Full Schedule
                </Button>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <Award className="h-6 w-6 text-yellow-600" />
                  <div>
                    <p className="font-medium">Perfect Attendance</p>
                    <p className="text-sm text-muted-foreground">June 2024</p>
                  </div>
                  <Badge variant="secondary" className="ml-auto">New</Badge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Star className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-medium">Science Fair Winner</p>
                    <p className="text-sm text-muted-foreground">May 2024</p>
                  </div>
                  <Button size="sm" variant="outline" className="ml-auto">
                    <Download className="h-4 w-4 mr-1" />
                    Certificate
                  </Button>
                </div>
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                  <div>
                    <p className="font-medium">Dean's List</p>
                    <p className="text-sm text-muted-foreground">April 2024</p>
                  </div>
                  <Button size="sm" variant="outline" className="ml-auto">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Download Report Card
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Fees Online
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact Teacher
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Library Slot
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Bus className="h-4 w-4 mr-2" />
                  Track School Bus
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Academics Tab */}
        <TabsContent value="academics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Subject Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Subject Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {academicData.map((subject) => (
                    <div key={subject.subject} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">{subject.subject}</span>
                          <Badge variant="secondary" className="ml-2">{subject.grade}</Badge>
                        </div>
                        <span className="font-semibold">{subject.marks}%</span>
                      </div>
                      <Progress value={subject.marks} className="h-2" />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Credits: {subject.credits}</span>
                        <span>Grade Points: {(subject.marks >= 97 ? 4.0 : subject.marks >= 93 ? 3.7 : subject.marks >= 90 ? 3.3 : subject.marks >= 87 ? 3.0 : subject.marks >= 83 ? 2.7 : subject.marks >= 80 ? 2.3 : 2.0).toFixed(1)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Assignment Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5" />
                  Assignment Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium">Mathematics Assignment #5</p>
                    <p className="text-sm text-muted-foreground">Submitted • Grade: A</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Completed</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium">Physics Lab Report</p>
                    <p className="text-sm text-muted-foreground">Due: Tomorrow</p>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium">English Essay</p>
                    <p className="text-sm text-muted-foreground">Due: Next Week</p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Assigned</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-medium">Chemistry Problem Set</p>
                    <p className="text-sm text-muted-foreground">Due: Yesterday</p>
                  </div>
                  <Badge className="bg-red-100 text-red-800">Overdue</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Exam Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Exams
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                    15
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Mathematics Final</p>
                    <p className="text-sm text-muted-foreground">June 15, 2024 • 9:00 AM • Room 204</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold">
                    18
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Physics Practical</p>
                    <p className="text-sm text-muted-foreground">June 18, 2024 • 2:00 PM • Lab 1</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                    20
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Chemistry Theory</p>
                    <p className="text-sm text-muted-foreground">June 20, 2024 • 10:00 AM • Room 301</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Study Materials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookmarkIcon className="h-5 w-5" />
                  Study Materials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Calculus Notes Ch.5</p>
                      <p className="text-sm text-muted-foreground">Mathematics</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <PlayCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium">Organic Chemistry Video</p>
                      <p className="text-sm text-muted-foreground">Chemistry</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="font-medium">Physics Formula Sheet</p>
                      <p className="text-sm text-muted-foreground">Physics</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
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
                  Monthly Attendance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="attendance" stroke="#3b82f6" strokeWidth={2} name="Attendance %" />
                    <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Target %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendance Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Total Days</span>
                  <span className="font-semibold">180</span>
                </div>
                <div className="flex justify-between">
                  <span>Present</span>
                  <span className="font-semibold text-green-600">173</span>
                </div>
                <div className="flex justify-between">
                  <span>Absent</span>
                  <span className="font-semibold text-red-600">7</span>
                </div>
                <div className="flex justify-between">
                  <span>Late</span>
                  <span className="font-semibold text-yellow-600">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Attendance Rate</span>
                  <span className="font-semibold text-blue-600">96.1%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Attendance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: 'Today', status: 'Present', time: '8:45 AM' },
                  { date: 'Yesterday', status: 'Present', time: '8:30 AM' },
                  { date: 'Jun 10', status: 'Late', time: '9:15 AM' },
                  { date: 'Jun 9', status: 'Present', time: '8:40 AM' },
                  { date: 'Jun 8', status: 'Absent', time: '-' }
                ].map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{record.date}</p>
                      <p className="text-sm text-muted-foreground">{record.time}</p>
                    </div>
                    <Badge className={
                      record.status === 'Present' ? 'bg-green-100 text-green-800' :
                      record.status === 'Late' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {record.status}
                    </Badge>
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
                  Fee Structure & Payments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={feeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {feeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Annual Fees</span>
                      <span className="font-semibold">$1,800</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-600">Amount Paid</span>
                      <span className="font-semibold text-green-600">$1,350</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-orange-600">Pending Amount</span>
                      <span className="font-semibold text-orange-600">$450</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: 'May 15, 2024', amount: '$450', status: 'Paid', method: 'Online' },
                  { date: 'Mar 15, 2024', amount: '$450', status: 'Paid', method: 'Bank Transfer' },
                  { date: 'Jan 15, 2024', amount: '$450', status: 'Paid', method: 'Cash' },
                  { date: 'Dec 15, 2023', amount: '$450', status: 'Paid', method: 'Online' }
                ].map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{payment.amount}</p>
                      <p className="text-sm text-muted-foreground">{payment.date} • {payment.method}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">{payment.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Fee Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { category: 'Tuition Fees', amount: '$1200', paid: '$900', color: 'blue' },
                    { category: 'Lab Fees', amount: '$200', paid: '$200', color: 'green' },
                    { category: 'Library Fees', amount: '$100', paid: '$100', color: 'purple' },
                    { category: 'Activity Fees', amount: '$300', paid: '$150', color: 'orange' }
                  ].map((fee, index) => (
                    <div key={index} className={`p-4 bg-${fee.color}-50 rounded-lg`}>
                      <h4 className={`font-medium text-${fee.color}-900`}>{fee.category}</h4>
                      <p className="text-2xl font-bold text-primary mt-2">{fee.amount}</p>
                      <p className={`text-sm text-${fee.color}-600`}>Paid: {fee.paid}</p>
                      <Progress value={(parseInt(fee.paid.slice(1)) / parseInt(fee.amount.slice(1))) * 100} className="mt-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Payment Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button className="flex-1">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Outstanding Fees
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download Receipt
                </Button>
                <Button variant="outline" className="flex-1">
                  <FileText className="h-4 w-4 mr-2" />
                  Fee Structure
                </Button>
                <Button variant="outline" className="flex-1">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Statement
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Library Tab */}
        <TabsContent value="library" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Library className="h-5 w-5" />
                  Books Borrowed by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={libraryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={100}
                      dataKey="books"
                      label={({ category, books }) => `${category}: ${books}`}
                    >
                      {libraryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Currently Borrowed Books</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { title: 'Advanced Calculus', author: 'Robert Smith', due: 'June 20, 2024', status: 'Due Soon' },
                  { title: 'Organic Chemistry', author: 'Maria Johnson', due: 'June 25, 2024', status: 'Active' },
                  { title: 'Physics Principles', author: 'David Wilson', due: 'July 1, 2024', status: 'Active' },
                  { title: 'World History', author: 'Sarah Davis', due: 'July 5, 2024', status: 'Active' }
                ].map((book, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium">{book.title}</p>
                      <p className="text-sm text-muted-foreground">by {book.author}</p>
                      <p className="text-sm text-muted-foreground">Due: {book.due}</p>
                    </div>
                    <Badge className={book.status === 'Due Soon' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}>
                      {book.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Library Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Books Currently Borrowed</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between">
                  <span>Books Returned This Year</span>
                  <span className="font-semibold">23</span>
                </div>
                <div className="flex justify-between">
                  <span>Overdue Books</span>
                  <span className="font-semibold text-red-600">0</span>
                </div>
                <div className="flex justify-between">
                  <span>Fine Amount</span>
                  <span className="font-semibold text-green-600">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Library Visits This Month</span>
                  <span className="font-semibold">8</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Search Library Catalog
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Reserve Study Room
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Renew Books
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Borrowing History
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5" />
                Weekly Class Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {weeklySchedule.map((day, dayIndex) => (
                  <div key={dayIndex} className="space-y-3">
                    <h3 className="font-semibold text-lg text-primary">{day.day}</h3>
                    <div className="grid gap-2">
                      {day.periods.map((period, periodIndex) => (
                        <div key={periodIndex} className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                          <div className="w-20 text-sm font-medium text-blue-600">
                            {period.time}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{period.subject}</p>
                            <p className="text-sm text-muted-foreground">{period.teacher}</p>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {period.room}
                          </div>
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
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
                  { activity: 'Science Club', role: 'President', status: 'Active' },
                  { activity: 'Basketball Team', role: 'Player', status: 'Active' },
                  { activity: 'Drama Society', role: 'Member', status: 'Active' },
                  { activity: 'Debate Team', role: 'Vice Captain', status: 'Active' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">{activity.activity}</p>
                      <p className="text-sm text-muted-foreground">Role: {activity.role}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">{activity.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { event: 'Science Fair', date: 'June 15, 2024', time: '10:00 AM' },
                  { event: 'Basketball Championship', date: 'June 18, 2024', time: '3:00 PM' },
                  { event: 'Drama Performance', date: 'June 22, 2024', time: '7:00 PM' },
                  { event: 'Debate Competition', date: 'June 25, 2024', time: '2:00 PM' }
                ].map((event, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-purple-600" />
                    <div className="flex-1">
                      <p className="font-medium">{event.event}</p>
                      <p className="text-sm text-muted-foreground">{event.date} • {event.time}</p>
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
                  Sports & Competitions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { competition: 'Inter-School Basketball', position: '2nd Place', date: 'May 2024' },
                  { competition: 'Regional Science Olympiad', position: '1st Place', date: 'April 2024' },
                  { competition: 'State Debate Championship', position: '3rd Place', date: 'March 2024' }
                ].map((comp, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="font-medium">{comp.competition}</p>
                      <p className="text-sm text-muted-foreground">{comp.date}</p>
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
                  Community Service
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between mb-4">
                  <span>Service Hours This Year</span>
                  <span className="font-semibold text-green-600">45 hours</span>
                </div>
                {[
                  { service: 'Local Food Bank', hours: '15 hours', date: 'May 2024' },
                  { service: 'Elementary School Tutoring', hours: '20 hours', date: 'Apr 2024' },
                  { service: 'Environmental Cleanup', hours: '10 hours', date: 'Mar 2024' }
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">{service.service}</p>
                      <p className="text-sm text-muted-foreground">{service.date}</p>
                    </div>
                    <span className="font-semibold text-green-600">{service.hours}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {studentName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{studentName}</h3>
                    <p className="text-muted-foreground">Grade 12 - Science Stream</p>
                    <Badge className="mt-1">Honor Roll Student</Badge>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Student ID</p>
                      <p className="font-medium">STU2024001</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Class</p>
                      <p className="font-medium">12-A</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Roll Number</p>
                      <p className="font-medium">15</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Section</p>
                      <p className="font-medium">Science</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Admission Date</p>
                      <p className="font-medium">Aug 15, 2022</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Academic Year</p>
                      <p className="font-medium">2023-2024</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">alex.johnson@school.edu</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">+1 (555) 123-4567</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Emergency Contact</p>
                    <p className="font-medium">+1 (555) 987-6543</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">123 Main Street, City, State 12345</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Update Contact Info
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Home className="h-5 w-5" />
                  Hostel Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Block</p>
                      <p className="font-medium">A-Block</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Room Number</p>
                      <p className="font-medium">A-205</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Roommate</p>
                      <p className="font-medium">John Smith</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Floor</p>
                      <p className="font-medium">2nd Floor</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Warden</p>
                    <p className="font-medium">Mrs. Johnson</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Check-in Date</p>
                    <p className="font-medium">August 15, 2023</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bus className="h-5 w-5" />
                  Transport Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Bus Route</p>
                      <p className="font-medium">Route 5A</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Bus Number</p>
                      <p className="font-medium">SCH-205</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Pickup Time</p>
                      <p className="font-medium">7:30 AM</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Drop Time</p>
                      <p className="font-medium">4:00 PM</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pickup Point</p>
                    <p className="font-medium">Main Street Stop</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Driver Contact</p>
                    <p className="font-medium">+1 (555) 456-7890</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <Bus className="h-4 w-4 mr-2" />
                  Track Bus Live
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}