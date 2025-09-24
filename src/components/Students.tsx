import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Progress } from "./ui/progress";
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2,
  TrendingUp,
  TrendingDown,
  Award,
  AlertTriangle
} from "lucide-react";

const mockStudents = [
  {
    id: 1,
    name: "Emma Johnson",
    grade: "Grade 10",
    class: "10-A",
    email: "emma.johnson@school.edu",
    phone: "+1 (555) 123-4567",
    overallGrade: 92,
    attendance: 95,
    status: "excellent",
    trend: "up",
    subjects: {
      math: 94,
      science: 89,
      english: 93,
      history: 90
    },
    behaviorScore: 95,
    parentContact: "Jane Johnson"
  },
  {
    id: 2,
    name: "Michael Chen",
    grade: "Grade 10",
    class: "10-B",
    email: "michael.chen@school.edu", 
    phone: "+1 (555) 234-5678",
    overallGrade: 87,
    attendance: 88,
    status: "good",
    trend: "stable",
    subjects: {
      math: 92,
      science: 85,
      english: 84,
      history: 88
    },
    behaviorScore: 82,
    parentContact: "Lisa Chen"
  },
  {
    id: 3,
    name: "Sophia Rodriguez",
    grade: "Grade 9",
    class: "9-A",
    email: "sophia.rodriguez@school.edu",
    phone: "+1 (555) 345-6789",
    overallGrade: 78,
    attendance: 72,
    status: "needs-attention",
    trend: "down",
    subjects: {
      math: 75,
      science: 80,
      english: 82,
      history: 76
    },
    behaviorScore: 70,
    parentContact: "Carlos Rodriguez"
  },
  {
    id: 4,
    name: "David Kim",
    grade: "Grade 11",
    class: "11-A",
    email: "david.kim@school.edu",
    phone: "+1 (555) 456-7890",
    overallGrade: 95,
    attendance: 98,
    status: "excellent",
    trend: "up",
    subjects: {
      math: 98,
      science: 96,
      english: 91,
      history: 95
    },
    behaviorScore: 98,
    parentContact: "Susan Kim"
  },
  {
    id: 5,
    name: "Olivia Thompson",
    grade: "Grade 12",
    class: "12-B",
    email: "olivia.thompson@school.edu",
    phone: "+1 (555) 567-8901",
    overallGrade: 89,
    attendance: 93,
    status: "good",
    trend: "up",
    subjects: {
      math: 87,
      science: 91,
      english: 92,
      history: 86
    },
    behaviorScore: 91,
    parentContact: "Robert Thompson"
  }
];

export function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState<typeof mockStudents[0] | null>(null);

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === "all" || student.grade === gradeFilter;
    const matchesStatus = statusFilter === "all" || student.status === statusFilter;
    
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>;
      case "good":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Good</Badge>;
      case "needs-attention":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Needs Attention</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4" />;
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 80) return "text-blue-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Students</h1>
          <p className="text-muted-foreground mt-1">
            Manage student records and track academic progress
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <CardTitle className="text-purple-900">AI Student Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Top Performers</h3>
                <p className="text-sm text-green-700">3 students ready for advanced coursework</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <div>
                <h3 className="font-medium text-amber-900">At-Risk Students</h3>
                <p className="text-sm text-amber-700">2 students need intervention support</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-medium text-blue-900">Improving Trends</h3>
                <p className="text-sm text-blue-700">Overall class performance up 8%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search students by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="lg:w-[180px]">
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
                <SelectItem value="needs-attention">Needs Attention</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student List ({filteredStudents.length})</CardTitle>
          <CardDescription>
            Overview of all students with performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Grade & Class</TableHead>
                <TableHead>Overall Grade</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} />
                        <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{student.grade}</p>
                      <p className="text-sm text-muted-foreground">{student.class}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${getPerformanceColor(student.overallGrade)}`}>
                        {student.overallGrade}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${getPerformanceColor(student.attendance)}`}>
                        {student.attendance}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(student.status)}
                  </TableCell>
                  <TableCell>
                    {getTrendIcon(student.trend)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedStudent(student)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Student Details - {student.name}</DialogTitle>
                            <DialogDescription>
                              Comprehensive student information and performance metrics
                            </DialogDescription>
                          </DialogHeader>
                          {selectedStudent && (
                            <div className="space-y-6">
                              {/* Basic Info */}
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-medium mb-2">Contact Information</h4>
                                  <div className="space-y-1 text-sm">
                                    <p><span className="font-medium">Email:</span> {selectedStudent.email}</p>
                                    <p><span className="font-medium">Phone:</span> {selectedStudent.phone}</p>
                                    <p><span className="font-medium">Parent:</span> {selectedStudent.parentContact}</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-2">Academic Info</h4>
                                  <div className="space-y-1 text-sm">
                                    <p><span className="font-medium">Grade:</span> {selectedStudent.grade}</p>
                                    <p><span className="font-medium">Class:</span> {selectedStudent.class}</p>
                                    <p><span className="font-medium">Status:</span> {selectedStudent.status}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Performance Metrics */}
                              <div>
                                <h4 className="font-medium mb-3">Performance Overview</h4>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Overall Grade</span>
                                      <span className="font-medium">{selectedStudent.overallGrade}%</span>
                                    </div>
                                    <Progress value={selectedStudent.overallGrade} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Attendance</span>
                                      <span className="font-medium">{selectedStudent.attendance}%</span>
                                    </div>
                                    <Progress value={selectedStudent.attendance} className="h-2" />
                                  </div>
                                </div>
                              </div>

                              {/* Subject Breakdown */}
                              <div>
                                <h4 className="font-medium mb-3">Subject Performance</h4>
                                <div className="grid grid-cols-2 gap-4">
                                  {Object.entries(selectedStudent.subjects).map(([subject, score]) => (
                                    <div key={subject}>
                                      <div className="flex justify-between text-sm mb-1">
                                        <span className="capitalize">{subject}</span>
                                        <span className="font-medium">{score}%</span>
                                      </div>
                                      <Progress value={score} className="h-2" />
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Behavior Score */}
                              <div>
                                <h4 className="font-medium mb-3">Behavior & Conduct</h4>
                                <div className="flex justify-between text-sm mb-1">
                                  <span>Behavior Score</span>
                                  <span className="font-medium">{selectedStudent.behaviorScore}%</span>
                                </div>
                                <Progress value={selectedStudent.behaviorScore} className="h-2" />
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