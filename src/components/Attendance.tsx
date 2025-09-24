import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Progress } from "./ui/progress";
import { 
  Search, 
  Calendar as CalendarIcon,
  Users,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Download,
  Eye
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const attendanceData = [
  { date: 'Mon 12/2', present: 1185, absent: 62, late: 15 },
  { date: 'Tue 12/3', present: 1203, absent: 44, late: 8 },
  { date: 'Wed 12/4', present: 1198, absent: 49, late: 12 },
  { date: 'Thu 12/5', present: 1210, absent: 37, late: 6 },
  { date: 'Fri 12/6', present: 1176, absent: 71, late: 18 }
];

const weeklyTrends = [
  { week: 'Week 1', attendance: 94.2 },
  { week: 'Week 2', attendance: 95.1 },
  { week: 'Week 3', attendance: 93.8 },
  { week: 'Week 4', attendance: 96.3 },
  { week: 'Week 5', attendance: 94.7 },
  { week: 'Week 6', attendance: 95.8 }
];

const mockAttendanceRecords = [
  {
    id: 1,
    studentName: "Emma Johnson",
    grade: "Grade 10",
    class: "10-A",
    totalDays: 120,
    presentDays: 114,
    absentDays: 6,
    lateDays: 3,
    attendanceRate: 95,
    lastAbsent: "2024-12-01",
    status: "good",
    pattern: "consistent",
    parentNotified: true
  },
  {
    id: 2,
    studentName: "Michael Chen",
    grade: "Grade 10",
    class: "10-B",
    totalDays: 120,
    presentDays: 105,
    absentDays: 15,
    lateDays: 8,
    attendanceRate: 87.5,
    lastAbsent: "2024-12-05",
    status: "attention",
    pattern: "declining",
    parentNotified: true
  },
  {
    id: 3,
    studentName: "Sophia Rodriguez",
    grade: "Grade 9",
    class: "9-A",
    totalDays: 120,
    presentDays: 86,
    absentDays: 34,
    lateDays: 12,
    attendanceRate: 71.7,
    lastAbsent: "2024-12-06",
    status: "critical",
    pattern: "irregular",
    parentNotified: false
  },
  {
    id: 4,
    studentName: "David Kim",
    grade: "Grade 11",
    class: "11-A",
    totalDays: 120,
    presentDays: 118,
    absentDays: 2,
    lateDays: 1,
    attendanceRate: 98.3,
    lastAbsent: "2024-11-15",
    status: "excellent",
    pattern: "consistent",
    parentNotified: false
  },
  {
    id: 5,
    studentName: "Olivia Thompson",
    grade: "Grade 12",
    class: "12-B",
    totalDays: 120,
    presentDays: 111,
    absentDays: 9,
    lateDays: 5,
    attendanceRate: 92.5,
    lastAbsent: "2024-11-28",
    status: "good",
    pattern: "stable",
    parentNotified: false
  }
];

export function Attendance() {
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const filteredRecords = mockAttendanceRecords.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.class.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === "all" || record.grade === gradeFilter;
    const matchesStatus = statusFilter === "all" || record.status === statusFilter;
    
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>;
      case "good":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Good</Badge>;
      case "attention":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Needs Attention</Badge>;
      case "critical":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Critical</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getPatternIcon = (pattern: string) => {
    switch (pattern) {
      case "consistent":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "stable":
        return <Clock className="w-4 h-4 text-blue-500" />;
      case "declining":
        return <TrendingDown className="w-4 h-4 text-yellow-500" />;
      case "irregular":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getAttendanceColor = (rate: number) => {
    if (rate >= 95) return "text-green-600";
    if (rate >= 90) return "text-blue-600";
    if (rate >= 80) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Attendance & Behavior</h1>
          <p className="text-muted-foreground mt-1">
            Track student attendance patterns and behavioral metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <CalendarIcon className="w-4 h-4 mr-2" />
                {selectedDate.toLocaleDateString()}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <CardHeader>
          <CardTitle className="text-orange-900">AI Attendance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <div>
                <h3 className="font-medium text-red-900">Critical Cases</h3>
                <p className="text-sm text-red-700">3 students below 80% attendance threshold</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingDown className="w-5 h-5 text-yellow-600" />
              <div>
                <h3 className="font-medium text-yellow-900">Pattern Detection</h3>
                <p className="text-sm text-yellow-700">Monday absences 40% higher than average</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Improvement</h3>
                <p className="text-sm text-green-700">Overall attendance up 2.1% this month</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Attendance</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.8%</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +1.2% from yesterday
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Students</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,182</div>
            <p className="text-xs text-muted-foreground">of 1,247 total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent Students</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">65</div>
            <p className="text-xs text-muted-foreground">12 unexcused</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late Arrivals</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">23</div>
            <p className="text-xs text-muted-foreground">-5 from yesterday</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Daily Attendance Overview</CardTitle>
            <CardDescription>
              This week's attendance breakdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" fill="#22c55e" name="Present" />
                <Bar dataKey="absent" fill="#ef4444" name="Absent" />
                <Bar dataKey="late" fill="#f59e0b" name="Late" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance Trends</CardTitle>
            <CardDescription>
              Attendance rate over the past 6 weeks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[90, 100]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="attendance" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search students by name or class..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="lg:w-[150px]">
                <SelectValue placeholder="All Grades" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Grades</SelectItem>
                <SelectItem value="Grade 9">Grade 9</SelectItem>
                <SelectItem value="Grade 10">Grade 10</SelectItem>
                <SelectItem value="Grade 11">Grade 11</SelectItem>
                <SelectItem value="Grade 12">Grade 12</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="lg:w-[180px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="excellent">Excellent</SelectItem>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="attention">Needs Attention</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Records Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student Attendance Records ({filteredRecords.length})</CardTitle>
          <CardDescription>
            Individual student attendance tracking and patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Attendance Rate</TableHead>
                <TableHead>Days Summary</TableHead>
                <TableHead>Last Absent</TableHead>
                <TableHead>Pattern</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Parent Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${record.studentName}`} />
                        <AvatarFallback>{record.studentName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{record.studentName}</p>
                        <p className="text-sm text-muted-foreground">{record.grade} • {record.class}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <span className={`text-lg font-semibold ${getAttendanceColor(record.attendanceRate)}`}>
                        {record.attendanceRate}%
                      </span>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                        <div 
                          className={`h-1.5 rounded-full ${
                            record.attendanceRate >= 95 ? 'bg-green-600' :
                            record.attendanceRate >= 90 ? 'bg-blue-600' :
                            record.attendanceRate >= 80 ? 'bg-yellow-600' : 'bg-red-600'
                          }`}
                          style={{ width: `${record.attendanceRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>Present:</span>
                        <span className="font-medium text-green-600">{record.presentDays}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Absent:</span>
                        <span className="font-medium text-red-600">{record.absentDays}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Late:</span>
                        <span className="font-medium text-yellow-600">{record.lateDays}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {new Date(record.lastAbsent).toLocaleDateString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getPatternIcon(record.pattern)}
                      <span className="text-sm capitalize">{record.pattern}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(record.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {record.parentNotified ? (
                        <Badge variant="outline" className="text-green-700 border-green-300">
                          Notified
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-gray-700 border-gray-300">
                          Pending
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        Contact Parent
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}