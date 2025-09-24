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
  Plus, 
  Eye, 
  Edit, 
  MoreHorizontal,
  Users,
  Clock,
  BookOpen,
  Calendar,
  Award,
  TrendingUp,
  Target,
  MapPin
} from "lucide-react";

const mockClasses = [
  {
    id: 1,
    name: "Advanced Mathematics",
    code: "MATH-401",
    teacher: "Dr. Sarah Wilson",
    grade: "Grade 10",
    subject: "Mathematics",
    room: "Room 101",
    schedule: "Mon, Wed, Fri - 9:00 AM",
    students: 28,
    capacity: 30,
    performance: 92,
    attendance: 95,
    status: "active",
    semester: "Fall 2024",
    description: "Advanced mathematical concepts including calculus and statistics",
    assignments: 12,
    completedAssignments: 10,
    avgGrade: 89
  },
  {
    id: 2,
    name: "Physics Laboratory",
    code: "PHY-301",
    teacher: "Prof. Michael Anderson",
    grade: "Grade 11",
    subject: "Physics",
    room: "Lab 202",
    schedule: "Tue, Thu - 2:00 PM",
    students: 22,
    capacity: 25,
    performance: 88,
    attendance: 91,
    status: "active",
    semester: "Fall 2024",
    description: "Hands-on physics experiments and practical applications",
    assignments: 8,
    completedAssignments: 7,
    avgGrade: 85
  },
  {
    id: 3,
    name: "English Literature",
    code: "ENG-201",
    teacher: "Ms. Emily Rodriguez",
    grade: "Grade 9",
    subject: "English",
    room: "Room 305",
    schedule: "Mon, Tue, Thu - 11:00 AM",
    students: 25,
    capacity: 28,
    performance: 86,
    attendance: 88,
    status: "active",
    semester: "Fall 2024",
    description: "Classic and contemporary literature analysis and creative writing",
    assignments: 15,
    completedAssignments: 13,
    avgGrade: 82
  },
  {
    id: 4,
    name: "World History",
    code: "HIS-301",
    teacher: "Mr. David Thompson",
    grade: "Grade 12",
    subject: "History",
    room: "Room 108",
    schedule: "Mon, Wed, Fri - 1:00 PM",
    students: 32,
    capacity: 35,
    performance: 94,
    attendance: 97,
    status: "active",
    semester: "Fall 2024",
    description: "Comprehensive study of world civilizations and historical events",
    assignments: 10,
    completedAssignments: 9,
    avgGrade: 91
  },
  {
    id: 5,
    name: "Digital Art & Design",
    code: "ART-401",
    teacher: "Ms. Lisa Chang",
    grade: "Grade 11",
    subject: "Arts",
    room: "Art Studio",
    schedule: "Tue, Thu - 10:00 AM",
    students: 18,
    capacity: 20,
    performance: 81,
    attendance: 85,
    status: "on-hold",
    semester: "Fall 2024",
    description: "Digital art creation using modern design tools and techniques",
    assignments: 6,
    completedAssignments: 4,
    avgGrade: 78
  }
];

export function Classes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedClass, setSelectedClass] = useState<typeof mockClasses[0] | null>(null);

  const filteredClasses = mockClasses.filter(classItem => {
    const matchesSearch = classItem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classItem.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classItem.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = subjectFilter === "all" || classItem.subject === subjectFilter;
    const matchesGrade = gradeFilter === "all" || classItem.grade === gradeFilter;
    const matchesStatus = statusFilter === "all" || classItem.status === statusFilter;
    
    return matchesSearch && matchesSubject && matchesGrade && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>;
      case "on-hold":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">On Hold</Badge>;
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Completed</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 80) return "text-blue-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getCapacityColor = (students: number, capacity: number) => {
    const percentage = (students / capacity) * 100;
    if (percentage >= 95) return "text-red-600";
    if (percentage >= 85) return "text-yellow-600";
    return "text-green-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Classes</h1>
          <p className="text-muted-foreground mt-1">
            Manage class schedules, enrollment, and academic performance
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Class
        </Button>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-900">AI Class Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Optimal Performance</h3>
                <p className="text-sm text-green-700">3 classes exceeding performance targets</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-medium text-blue-900">Capacity Management</h3>
                <p className="text-sm text-blue-700">2 classes near capacity - consider expansion</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <div>
                <h3 className="font-medium text-purple-900">Engagement Trends</h3>
                <p className="text-sm text-purple-700">Assignment completion up 12% this month</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockClasses.length}</div>
            <p className="text-xs text-muted-foreground">Active classes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockClasses.reduce((sum, c) => sum + c.students, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Enrolled students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(mockClasses.reduce((sum, c) => sum + c.performance, 0) / mockClasses.length)}%
            </div>
            <p className="text-xs text-muted-foreground">Class average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Attendance</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(mockClasses.reduce((sum, c) => sum + c.attendance, 0) / mockClasses.length)}%
            </div>
            <p className="text-xs text-muted-foreground">Attendance rate</p>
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
                  placeholder="Search classes by name, code, or teacher..."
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
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="lg:w-[140px]">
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
              <SelectTrigger className="lg:w-[130px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on-hold">On Hold</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Classes Table */}
      <Card>
        <CardHeader>
          <CardTitle>Class Overview ({filteredClasses.length})</CardTitle>
          <CardDescription>
            Detailed view of all classes with performance and enrollment metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Class Details</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead>Enrollment</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClasses.map((classItem) => (
                <TableRow key={classItem.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{classItem.name}</p>
                      <p className="text-sm text-muted-foreground">{classItem.code} • {classItem.grade}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{classItem.room}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${classItem.teacher}`} />
                        <AvatarFallback className="text-xs">{classItem.teacher.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{classItem.teacher}</p>
                        <p className="text-xs text-muted-foreground">{classItem.subject}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{classItem.schedule}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <span className={`font-medium ${getCapacityColor(classItem.students, classItem.capacity)}`}>
                        {classItem.students}/{classItem.capacity}
                      </span>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full" 
                          style={{ width: `${(classItem.students / classItem.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getPerformanceColor(classItem.performance)}`}>
                      {classItem.performance}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getPerformanceColor(classItem.attendance)}`}>
                      {classItem.attendance}%
                    </span>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(classItem.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedClass(classItem)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Class Details - {classItem.name}</DialogTitle>
                            <DialogDescription>
                              Comprehensive class information and analytics
                            </DialogDescription>
                          </DialogHeader>
                          {selectedClass && (
                            <div className="space-y-6">
                              {/* Basic Info */}
                              <div className="grid grid-cols-2 gap-6">
                                <div>
                                  <h4 className="font-medium mb-3">Class Information</h4>
                                  <div className="space-y-2 text-sm">
                                    <p><span className="font-medium">Code:</span> {selectedClass.code}</p>
                                    <p><span className="font-medium">Subject:</span> {selectedClass.subject}</p>
                                    <p><span className="font-medium">Grade:</span> {selectedClass.grade}</p>
                                    <p><span className="font-medium">Room:</span> {selectedClass.room}</p>
                                    <p><span className="font-medium">Schedule:</span> {selectedClass.schedule}</p>
                                    <p><span className="font-medium">Semester:</span> {selectedClass.semester}</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-3">Instructor</h4>
                                  <div className="flex items-center gap-3 mb-3">
                                    <Avatar>
                                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedClass.teacher}`} />
                                      <AvatarFallback>{selectedClass.teacher.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <p className="font-medium">{selectedClass.teacher}</p>
                                      <p className="text-sm text-muted-foreground">{selectedClass.subject} Department</p>
                                    </div>
                                  </div>
                                  <p className="text-sm text-muted-foreground">{selectedClass.description}</p>
                                </div>
                              </div>

                              {/* Performance Metrics */}
                              <div>
                                <h4 className="font-medium mb-3">Performance Overview</h4>
                                <div className="grid grid-cols-4 gap-4">
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Class Performance</span>
                                      <span className="font-medium">{selectedClass.performance}%</span>
                                    </div>
                                    <Progress value={selectedClass.performance} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Attendance Rate</span>
                                      <span className="font-medium">{selectedClass.attendance}%</span>
                                    </div>
                                    <Progress value={selectedClass.attendance} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Capacity</span>
                                      <span className="font-medium">{Math.round((selectedClass.students / selectedClass.capacity) * 100)}%</span>
                                    </div>
                                    <Progress value={(selectedClass.students / selectedClass.capacity) * 100} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Assignment Completion</span>
                                      <span className="font-medium">{Math.round((selectedClass.completedAssignments / selectedClass.assignments) * 100)}%</span>
                                    </div>
                                    <Progress value={(selectedClass.completedAssignments / selectedClass.assignments) * 100} className="h-2" />
                                  </div>
                                </div>
                              </div>

                              {/* Statistics Cards */}
                              <div className="grid grid-cols-4 gap-4">
                                <Card>
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Enrollment</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="text-2xl font-bold">{selectedClass.students}</div>
                                    <p className="text-xs text-muted-foreground">of {selectedClass.capacity} capacity</p>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Avg Grade</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="text-2xl font-bold">{selectedClass.avgGrade}%</div>
                                    <p className="text-xs text-muted-foreground">Class average</p>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Assignments</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="text-2xl font-bold">{selectedClass.assignments}</div>
                                    <p className="text-xs text-muted-foreground">{selectedClass.completedAssignments} completed</p>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Status</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    {getStatusBadge(selectedClass.status)}
                                    <p className="text-xs text-muted-foreground mt-1">Current semester</p>
                                  </CardContent>
                                </Card>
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