import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Download, 
  Calendar as CalendarIcon,
  FileText,
  BarChart3,
  TrendingUp,
  Users,
  BookOpen,
  Clock,
  Filter,
  Eye,
  Share,
  Printer,
  Mail
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from "recharts";

const academicPerformanceData = [
  { month: 'Aug', math: 78, science: 82, english: 85, history: 80, arts: 88 },
  { month: 'Sep', math: 81, science: 84, english: 87, history: 82, arts: 90 },
  { month: 'Oct', math: 83, science: 86, english: 86, history: 85, arts: 89 },
  { month: 'Nov', math: 85, science: 88, english: 89, history: 87, arts: 92 },
  { month: 'Dec', math: 87, science: 90, english: 91, history: 89, arts: 94 }
];

const attendanceByGrade = [
  { grade: 'Grade 9', attendance: 92.5, students: 245 },
  { grade: 'Grade 10', attendance: 94.2, students: 268 },
  { grade: 'Grade 11', attendance: 91.8, students: 252 },
  { grade: 'Grade 12', attendance: 96.1, students: 234 }
];

const subjectEnrollment = [
  { name: 'Mathematics', value: 980, color: '#8884d8' },
  { name: 'Science', value: 856, color: '#82ca9d' },
  { name: 'English', value: 999, color: '#ffc658' },
  { name: 'History', value: 743, color: '#ff7300' },
  { name: 'Arts', value: 425, color: '#00ff88' },
  { name: 'PE', value: 890, color: '#ff0088' }
];

const teacherWorkload = [
  { teacher: 'Dr. Sarah Wilson', classes: 6, students: 142, avgGrade: 87.2, satisfaction: 4.8 },
  { teacher: 'Prof. Michael Anderson', classes: 5, students: 125, avgGrade: 84.6, satisfaction: 4.6 },
  { teacher: 'Ms. Emily Rodriguez', classes: 7, students: 168, avgGrade: 89.1, satisfaction: 4.7 },
  { teacher: 'Mr. David Thompson', classes: 8, students: 195, avgGrade: 91.3, satisfaction: 4.9 },
  { teacher: 'Ms. Lisa Chang', classes: 4, students: 98, avgGrade: 86.8, satisfaction: 4.5 }
];

const mockReports = [
  {
    id: 1,
    title: "Monthly Academic Performance Report",
    type: "Academic",
    category: "Performance",
    generatedBy: "AI System",
    dateGenerated: "2024-12-06",
    period: "November 2024",
    status: "completed",
    description: "Comprehensive analysis of student academic performance across all subjects",
    format: "PDF",
    size: "2.3 MB",
    recipients: ["Principal", "Academic Committee"],
    keyInsights: ["Math scores improved 12%", "3 students need intervention", "Overall GPA increased to 3.6"]
  },
  {
    id: 2,
    title: "Attendance Analysis Report",
    type: "Attendance",
    category: "Behavioral",
    generatedBy: "Ms. Jennifer Adams",
    dateGenerated: "2024-12-05",
    period: "Fall Semester 2024",
    status: "completed",
    description: "Detailed attendance patterns and trends analysis",
    format: "Excel",
    size: "1.8 MB",
    recipients: ["Guidance Counselors", "Class Teachers"],
    keyInsights: ["94.5% average attendance", "Monday absences 40% higher", "15 students below 80% threshold"]
  },
  {
    id: 3,
    title: "Teacher Performance Evaluation",
    type: "Staff",
    category: "Performance",
    generatedBy: "HR Department",
    dateGenerated: "2024-12-04",
    period: "Q2 2024",
    status: "in-progress",
    description: "Quarterly evaluation of teaching effectiveness and student satisfaction",
    format: "PDF",
    size: "3.1 MB",
    recipients: ["Principal", "Department Heads"],
    keyInsights: ["4.7 average satisfaction", "2 teachers need mentoring", "Professional development recommended"]
  },
  {
    id: 4,
    title: "Financial Budget Analysis",
    type: "Financial",
    category: "Administrative",
    generatedBy: "Finance Office",
    dateGenerated: "2024-12-03",
    period: "FY 2024",
    status: "draft",
    description: "Annual budget allocation and expenditure analysis",
    format: "PDF",
    size: "4.2 MB",
    recipients: ["Board of Directors", "Principal"],
    keyInsights: ["95% budget utilization", "Technology investments ROI: 23%", "5% surplus allocated to infrastructure"]
  },
  {
    id: 5,
    title: "Parent Engagement Survey Results",
    type: "Survey",
    category: "Community",
    generatedBy: "AI Analytics",
    dateGenerated: "2024-12-02",
    period: "October 2024",
    status: "completed",
    description: "Analysis of parent satisfaction and engagement levels",
    format: "PDF",
    size: "1.9 MB",
    recipients: ["Principal", "Parent Committee"],
    keyInsights: ["87% parent satisfaction", "Communication rated 4.2/5", "Event participation up 15%"]
  }
];

export function Reports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReport, setSelectedReport] = useState<typeof mockReports[0] | null>(null);
  const [dateRange, setDateRange] = useState({ from: new Date(), to: new Date() });

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || report.type === typeFilter;
    const matchesStatus = statusFilter === "all" || report.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">In Progress</Badge>;
      case "draft":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Draft</Badge>;
      case "scheduled":
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Scheduled</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Academic":
        return <BookOpen className="w-4 h-4" />;
      case "Attendance":
        return <Clock className="w-4 h-4" />;
      case "Staff":
        return <Users className="w-4 h-4" />;
      case "Financial":
        return <BarChart3 className="w-4 h-4" />;
      case "Survey":
        return <FileText className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Generate insights and export comprehensive reports
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Advanced Filters
          </Button>
          <Button>
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-teal-50 to-cyan-50 border-teal-200">
        <CardHeader>
          <CardTitle className="text-teal-900">AI Report Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Performance Trends</h3>
                <p className="text-sm text-green-700">Academic performance up 8.5% year-over-year</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-medium text-blue-900">Data Quality</h3>
                <p className="text-sm text-blue-700">98.7% data completeness across all metrics</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-purple-600" />
              <div>
                <h3 className="font-medium text-purple-900">Automated Reports</h3>
                <p className="text-sm text-purple-700">15 reports scheduled for auto-generation</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analytics Dashboard */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="academic">Academic Performance</TabsTrigger>
          <TabsTrigger value="attendance">Attendance Analytics</TabsTrigger>
          <TabsTrigger value="staff">Staff Reports</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockReports.length}</div>
                <p className="text-xs text-muted-foreground">This semester</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Automated Reports</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">73%</div>
                <p className="text-xs text-muted-foreground">AI-generated insights</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Data Points</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.8M</div>
                <p className="text-xs text-muted-foreground">Analyzed this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Report Recipients</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">47</div>
                <p className="text-xs text-muted-foreground">Active stakeholders</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject Enrollment Distribution</CardTitle>
                <CardDescription>Current enrollment across subjects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={subjectEnrollment}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {subjectEnrollment.map((entry, index) => (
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
                <CardTitle>Attendance by Grade Level</CardTitle>
                <CardDescription>Average attendance rates per grade</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={attendanceByGrade}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="grade" />
                    <YAxis domain={[88, 98]} />
                    <Tooltip />
                    <Bar dataKey="attendance" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="academic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Academic Performance Trends</CardTitle>
              <CardDescription>Monthly progress across all subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={academicPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="math" stackId="1" stroke="#8884d8" fill="#8884d8" />
                  <Area type="monotone" dataKey="science" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                  <Area type="monotone" dataKey="english" stackId="1" stroke="#ffc658" fill="#ffc658" />
                  <Area type="monotone" dataKey="history" stackId="1" stroke="#ff7300" fill="#ff7300" />
                  <Area type="monotone" dataKey="arts" stackId="1" stroke="#00ff88" fill="#00ff88" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject Performance Comparison</CardTitle>
                <CardDescription>Current month averages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Mathematics', 'Science', 'English', 'History', 'Arts'].map((subject, index) => {
                    const scores = [87, 90, 91, 89, 94];
                    return (
                      <div key={subject} className="flex items-center justify-between">
                        <span className="font-medium">{subject}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${scores[index]}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium w-12">{scores[index]}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Grade Distribution</CardTitle>
                <CardDescription>Overall grade distribution this semester</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { grade: 'A+ (90-100%)', count: 156, percentage: 15.2 },
                    { grade: 'A (80-89%)', count: 298, percentage: 29.1 },
                    { grade: 'B (70-79%)', count: 387, percentage: 37.8 },
                    { grade: 'C (60-69%)', count: 132, percentage: 12.9 },
                    { grade: 'D (50-59%)', count: 41, percentage: 4.0 },
                    { grade: 'F (Below 50%)', count: 10, percentage: 1.0 }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <span className="text-sm font-medium">{item.grade}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{item.count} students</span>
                        <span className="text-xs text-muted-foreground">({item.percentage}%)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Attendance Patterns</CardTitle>
                <CardDescription>Attendance rates by day of week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { day: 'Mon', rate: 91.2 },
                    { day: 'Tue', rate: 95.8 },
                    { day: 'Wed', rate: 96.1 },
                    { day: 'Thu', rate: 94.7 },
                    { day: 'Fri', rate: 89.5 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis domain={[85, 100]} />
                    <Tooltip />
                    <Bar dataKey="rate" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Attendance Trends</CardTitle>
                <CardDescription>Attendance rate progression</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={[
                    { month: 'Aug', rate: 93.2 },
                    { month: 'Sep', rate: 94.8 },
                    { month: 'Oct', rate: 92.1 },
                    { month: 'Nov', rate: 95.3 },
                    { month: 'Dec', rate: 94.7 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[90, 97]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="staff" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Teacher Workload Analysis</CardTitle>
              <CardDescription>Class distribution and performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Teacher</TableHead>
                    <TableHead>Classes</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Avg Grade</TableHead>
                    <TableHead>Satisfaction</TableHead>
                    <TableHead>Workload</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teacherWorkload.map((teacher, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{teacher.teacher}</TableCell>
                      <TableCell>{teacher.classes}</TableCell>
                      <TableCell>{teacher.students}</TableCell>
                      <TableCell>{teacher.avgGrade}%</TableCell>
                      <TableCell>{teacher.satisfaction}/5.0</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                teacher.classes <= 5 ? 'bg-green-600' :
                                teacher.classes <= 7 ? 'bg-yellow-600' : 'bg-red-600'
                              }`}
                              style={{ width: `${(teacher.classes / 10) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {teacher.classes <= 5 ? 'Low' : teacher.classes <= 7 ? 'Medium' : 'High'}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search reports by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="lg:w-[150px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Academic">Academic</SelectItem>
                <SelectItem value="Attendance">Attendance</SelectItem>
                <SelectItem value="Staff">Staff</SelectItem>
                <SelectItem value="Financial">Financial</SelectItem>
                <SelectItem value="Survey">Survey</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="lg:w-[140px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Date Range
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={dateRange.from}
                  onSelect={(date) => date && setDateRange(prev => ({ ...prev, from: date }))}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Generated Reports ({filteredReports.length})</CardTitle>
          <CardDescription>
            Comprehensive list of all reports and analytics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Details</TableHead>
                <TableHead>Type & Category</TableHead>
                <TableHead>Generated By</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Format & Size</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{report.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{report.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Generated: {new Date(report.dateGenerated).toLocaleDateString()}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getTypeIcon(report.type)}
                      <div>
                        <p className="font-medium">{report.type}</p>
                        <p className="text-sm text-muted-foreground">{report.category}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{report.generatedBy}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{report.period}</span>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(report.status)}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{report.format}</p>
                      <p className="text-xs text-muted-foreground">{report.size}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4" />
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