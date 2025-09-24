import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  MoreHorizontal,
  FileText,
  Calendar,
  Clock,
  Users,
  Trophy,
  TrendingUp,
  Target,
  BookOpen,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from "recharts";

const mockAssessments = [
  {
    id: 1,
    title: "Mathematics Midterm Exam",
    subject: "Mathematics",
    grade: "Grade 10",
    teacher: "Dr. Sarah Wilson",
    type: "Exam",
    totalMarks: 100,
    duration: 120,
    dueDate: "2024-12-15",
    status: "upcoming",
    studentsAssigned: 85,
    studentsCompleted: 0,
    averageScore: null,
    description: "Comprehensive midterm covering algebra, geometry, and basic calculus",
    difficulty: "medium",
    topics: ["Algebra", "Geometry", "Statistics"]
  },
  {
    id: 2,
    title: "Physics Lab Report #3",
    subject: "Physics",
    grade: "Grade 11",
    teacher: "Prof. Michael Anderson",
    type: "Assignment",
    totalMarks: 50,
    duration: null,
    dueDate: "2024-12-10",
    status: "in-progress",
    studentsAssigned: 65,
    studentsCompleted: 42,
    averageScore: 78.5,
    description: "Analysis of electromagnetic induction experiments",
    difficulty: "hard",
    topics: ["Electromagnetic Induction", "Lab Analysis", "Data Interpretation"]
  },
  {
    id: 3,
    title: "English Literature Essay",
    subject: "English",
    grade: "Grade 9",
    teacher: "Ms. Emily Rodriguez",
    type: "Essay",
    totalMarks: 75,
    duration: null,
    dueDate: "2024-12-08",
    status: "completed",
    studentsAssigned: 95,
    studentsCompleted: 95,
    averageScore: 82.3,
    description: "Analysis of character development in To Kill a Mockingbird",
    difficulty: "medium",
    topics: ["Character Analysis", "Literary Devices", "Critical Thinking"]
  },
  {
    id: 4,
    title: "History Quiz - World War II",
    subject: "History",
    grade: "Grade 12",
    teacher: "Mr. David Thompson",
    type: "Quiz",
    totalMarks: 25,
    duration: 30,
    dueDate: "2024-12-12",
    status: "grading",
    studentsAssigned: 72,
    studentsCompleted: 72,
    averageScore: 88.7,
    description: "Quick assessment on major events and consequences of WWII",
    difficulty: "easy",
    topics: ["World War II", "Historical Events", "Cause and Effect"]
  },
  {
    id: 5,
    title: "Art Portfolio Review",
    subject: "Arts",
    grade: "Grade 11",
    teacher: "Ms. Lisa Chang",
    type: "Project",
    totalMarks: 100,
    duration: null,
    dueDate: "2024-12-20",
    status: "upcoming",
    studentsAssigned: 28,
    studentsCompleted: 0,
    averageScore: null,
    description: "Compilation and presentation of semester artwork",
    difficulty: "medium",
    topics: ["Portfolio Curation", "Artistic Techniques", "Presentation Skills"]
  }
];

const gradeDistribution = [
  { grade: "A+", count: 45, color: "#22c55e" },
  { grade: "A", count: 78, color: "#3b82f6" },
  { grade: "B+", count: 92, color: "#8b5cf6" },
  { grade: "B", count: 67, color: "#f59e0b" },
  { grade: "C+", count: 34, color: "#ef4444" },
  { grade: "C", count: 18, color: "#6b7280" },
  { grade: "F", count: 8, color: "#dc2626" }
];

const performanceTrends = [
  { month: "Aug", average: 78.5 },
  { month: "Sep", average: 81.2 },
  { month: "Oct", average: 83.7 },
  { month: "Nov", average: 85.1 },
  { month: "Dec", average: 87.3 }
];

const subjectPerformance = [
  { subject: "Math", average: 84.2, assignments: 12 },
  { subject: "Physics", average: 79.8, assignments: 8 },
  { subject: "English", average: 88.5, assignments: 15 },
  { subject: "History", average: 86.1, assignments: 10 },
  { subject: "Arts", average: 91.3, assignments: 6 }
];

export function Assessments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedAssessment, setSelectedAssessment] = useState<typeof mockAssessments[0] | null>(null);

  const filteredAssessments = mockAssessments.filter(assessment => {
    const matchesSearch = assessment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assessment.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = subjectFilter === "all" || assessment.subject === subjectFilter;
    const matchesStatus = statusFilter === "all" || assessment.status === statusFilter;
    const matchesType = typeFilter === "all" || assessment.type === typeFilter;
    
    return matchesSearch && matchesSubject && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Upcoming</Badge>;
      case "in-progress":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">In Progress</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>;
      case "grading":
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Grading</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return <Badge variant="outline" className="text-green-700 border-green-300">Easy</Badge>;
      case "medium":
        return <Badge variant="outline" className="text-yellow-700 border-yellow-300">Medium</Badge>;
      case "hard":
        return <Badge variant="outline" className="text-red-700 border-red-300">Hard</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getCompletionColor = (completed: number, total: number) => {
    const percentage = (completed / total) * 100;
    if (percentage === 100) return "text-green-600";
    if (percentage >= 80) return "text-blue-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Assessments</h1>
          <p className="text-muted-foreground mt-1">
            Create, manage, and analyze student assessments and evaluations
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Assessment
        </Button>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
        <CardHeader>
          <CardTitle className="text-purple-900">AI Assessment Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Performance Growth</h3>
                <p className="text-sm text-green-700">Average scores improved 8.8% this semester</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-medium text-blue-900">Assessment Balance</h3>
                <p className="text-sm text-blue-700">Optimal mix of assessment types detected</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-yellow-600" />
              <div>
                <h3 className="font-medium text-yellow-900">Top Performers</h3>
                <p className="text-sm text-yellow-700">123 students achieving A-level grades</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assessments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAssessments.length}</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Grading</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {mockAssessments.filter(a => a.status === "grading").length}
            </div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85.2%</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              +2.1% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.7%</div>
            <p className="text-xs text-muted-foreground">On-time submissions</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="distribution">Grade Distribution</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject Performance</CardTitle>
                <CardDescription>Average scores by subject area</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={subjectPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[70, 95]} />
                    <Tooltip />
                    <Bar dataKey="average" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
                <CardDescription>Monthly average scores progression</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[75, 90]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="average" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {subjectPerformance.map((subject, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-base">{subject.subject}</CardTitle>
                  <CardDescription>{subject.assignments} assessments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">{subject.average}%</div>
                  <Progress value={subject.average} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    Class average performance
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Grade Distribution</CardTitle>
              <CardDescription>Distribution of grades across all assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={gradeDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="count"
                      label={({ grade, count }) => `${grade}: ${count}`}
                    >
                      {gradeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3">
                  {gradeDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="font-medium">Grade {item.grade}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold">{item.count}</span>
                        <p className="text-xs text-muted-foreground">
                          {((item.count / gradeDistribution.reduce((sum, g) => sum + g.count, 0)) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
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
                  placeholder="Search assessments by title or teacher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="lg:w-[150px]">
                <SelectValue placeholder="All Subjects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                <SelectItem value="Mathematics">Mathematics</SelectItem>
                <SelectItem value="Physics">Physics</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="History">History</SelectItem>
                <SelectItem value="Arts">Arts</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="lg:w-[130px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Exam">Exam</SelectItem>
                <SelectItem value="Assignment">Assignment</SelectItem>
                <SelectItem value="Quiz">Quiz</SelectItem>
                <SelectItem value="Project">Project</SelectItem>
                <SelectItem value="Essay">Essay</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="lg:w-[140px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="grading">Grading</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Assessments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Assessment List ({filteredAssessments.length})</CardTitle>
          <CardDescription>
            Comprehensive view of all assessments and their progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Assessment</TableHead>
                <TableHead>Subject & Teacher</TableHead>
                <TableHead>Type & Difficulty</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Completion</TableHead>
                <TableHead>Average Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssessments.map((assessment) => (
                <TableRow key={assessment.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{assessment.title}</p>
                      <p className="text-sm text-muted-foreground">{assessment.grade}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{assessment.totalMarks} marks</span>
                        {assessment.duration && (
                          <>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{assessment.duration} min</span>
                          </>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{assessment.subject}</p>
                      <p className="text-sm text-muted-foreground">{assessment.teacher}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant="outline">{assessment.type}</Badge>
                      {getDifficultyBadge(assessment.difficulty)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        {new Date(assessment.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <span className={`font-medium ${getCompletionColor(assessment.studentsCompleted, assessment.studentsAssigned)}`}>
                        {assessment.studentsCompleted}/{assessment.studentsAssigned}
                      </span>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full" 
                          style={{ width: `${(assessment.studentsCompleted / assessment.studentsAssigned) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {assessment.averageScore ? (
                      <span className="font-semibold">
                        {assessment.averageScore}%
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(assessment.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedAssessment(assessment)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{assessment.title}</DialogTitle>
                            <DialogDescription>
                              Detailed assessment information and analytics
                            </DialogDescription>
                          </DialogHeader>
                          {selectedAssessment && (
                            <div className="space-y-6">
                              {/* Basic Info */}
                              <div className="grid grid-cols-2 gap-6">
                                <div>
                                  <h4 className="font-medium mb-3">Assessment Details</h4>
                                  <div className="space-y-2 text-sm">
                                    <p><span className="font-medium">Subject:</span> {selectedAssessment.subject}</p>
                                    <p><span className="font-medium">Teacher:</span> {selectedAssessment.teacher}</p>
                                    <p><span className="font-medium">Grade:</span> {selectedAssessment.grade}</p>
                                    <p><span className="font-medium">Type:</span> {selectedAssessment.type}</p>
                                    <p><span className="font-medium">Total Marks:</span> {selectedAssessment.totalMarks}</p>
                                    {selectedAssessment.duration && (
                                      <p><span className="font-medium">Duration:</span> {selectedAssessment.duration} minutes</p>
                                    )}
                                    <p><span className="font-medium">Due Date:</span> {new Date(selectedAssessment.dueDate).toLocaleDateString()}</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-3">Progress & Performance</h4>
                                  <div className="space-y-3">
                                    <div>
                                      <div className="flex justify-between text-sm mb-1">
                                        <span>Completion Rate</span>
                                        <span className="font-medium">
                                          {Math.round((selectedAssessment.studentsCompleted / selectedAssessment.studentsAssigned) * 100)}%
                                        </span>
                                      </div>
                                      <Progress value={(selectedAssessment.studentsCompleted / selectedAssessment.studentsAssigned) * 100} className="h-2" />
                                    </div>
                                    {selectedAssessment.averageScore && (
                                      <div>
                                        <div className="flex justify-between text-sm mb-1">
                                          <span>Average Score</span>
                                          <span className="font-medium">{selectedAssessment.averageScore}%</span>
                                        </div>
                                        <Progress value={selectedAssessment.averageScore} className="h-2" />
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Description */}
                              <div>
                                <h4 className="font-medium mb-2">Description</h4>
                                <p className="text-sm text-muted-foreground">{selectedAssessment.description}</p>
                              </div>

                              {/* Topics */}
                              <div>
                                <h4 className="font-medium mb-2">Topics Covered</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedAssessment.topics.map((topic, index) => (
                                    <Badge key={index} variant="outline">
                                      {topic}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {/* Status and Difficulty */}
                              <div className="flex items-center gap-4">
                                <div>
                                  <h4 className="font-medium mb-1">Status</h4>
                                  {getStatusBadge(selectedAssessment.status)}
                                </div>
                                <div>
                                  <h4 className="font-medium mb-1">Difficulty</h4>
                                  {getDifficultyBadge(selectedAssessment.difficulty)}
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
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