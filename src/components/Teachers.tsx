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
  BookOpen,
  Clock,
  Users,
  Award,
  TrendingUp,
  Calendar,
  Mail,
  Phone
} from "lucide-react";

const mockTeachers = [
  {
    id: 1,
    name: "Dr. Sarah Wilson",
    email: "sarah.wilson@school.edu",
    phone: "+1 (555) 987-6543",
    subjects: ["Mathematics", "Statistics"],
    department: "Mathematics",
    experience: 12,
    classes: 5,
    students: 127,
    performance: 94,
    satisfaction: 4.8,
    status: "active",
    joinDate: "2012-08-15",
    qualifications: ["PhD Mathematics", "Teaching Certification"],
    schedule: "Mon-Fri, 8:00 AM - 3:00 PM"
  },
  {
    id: 2,
    name: "Prof. Michael Anderson",
    email: "michael.anderson@school.edu",
    phone: "+1 (555) 876-5432",
    subjects: ["Physics", "Chemistry"],
    department: "Science",
    experience: 8,
    classes: 6,
    students: 142,
    performance: 91,
    satisfaction: 4.6,
    status: "active",
    joinDate: "2016-01-10",
    qualifications: ["MSc Physics", "Teaching Certification"],
    schedule: "Mon-Fri, 9:00 AM - 4:00 PM"
  },
  {
    id: 3,
    name: "Ms. Emily Rodriguez",
    email: "emily.rodriguez@school.edu",
    phone: "+1 (555) 765-4321",
    subjects: ["English Literature", "Creative Writing"],
    department: "English",
    experience: 6,
    classes: 4,
    students: 98,
    performance: 89,
    satisfaction: 4.7,
    status: "active",
    joinDate: "2018-09-01",
    qualifications: ["MA English Literature", "Teaching Certification"],
    schedule: "Mon-Fri, 8:30 AM - 3:30 PM"
  },
  {
    id: 4,
    name: "Mr. David Thompson",
    email: "david.thompson@school.edu",
    phone: "+1 (555) 654-3210",
    subjects: ["World History", "Geography"],
    department: "Social Studies",
    experience: 15,
    classes: 7,
    students: 165,
    performance: 96,
    satisfaction: 4.9,
    status: "active",
    joinDate: "2009-03-20",
    qualifications: ["MA History", "PhD Geography", "Teaching Certification"],
    schedule: "Mon-Fri, 7:30 AM - 2:30 PM"
  },
  {
    id: 5,
    name: "Ms. Lisa Chang",
    email: "lisa.chang@school.edu",
    phone: "+1 (555) 543-2109",
    subjects: ["Art", "Design"],
    department: "Arts",
    experience: 4,
    classes: 3,
    students: 75,
    performance: 87,
    satisfaction: 4.5,
    status: "on-leave",
    joinDate: "2020-08-15",
    qualifications: ["BFA Arts", "Teaching Certification"],
    schedule: "Mon-Thu, 10:00 AM - 5:00 PM"
  }
];

export function Teachers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTeacher, setSelectedTeacher] = useState<typeof mockTeachers[0] | null>(null);

  const filteredTeachers = mockTeachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.subjects.some(subject => subject.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDepartment = departmentFilter === "all" || teacher.department === departmentFilter;
    const matchesStatus = statusFilter === "all" || teacher.status === statusFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>;
      case "on-leave":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">On Leave</Badge>;
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Inactive</Badge>;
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teachers & Staff</h1>
          <p className="text-muted-foreground mt-1">
            Manage faculty information and track teaching performance
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Teacher
        </Button>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">AI Teaching Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Top Performers</h3>
                <p className="text-sm text-green-700">3 teachers with 95%+ student satisfaction</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="font-medium text-blue-900">Professional Development</h3>
                <p className="text-sm text-blue-700">5 teachers ready for advanced training</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-purple-600" />
              <div>
                <h3 className="font-medium text-purple-900">Workload Balance</h3>
                <p className="text-sm text-purple-700">Optimal class distribution achieved</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockTeachers.length}</div>
            <p className="text-xs text-muted-foreground">Active staff members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Experience</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(mockTeachers.reduce((sum, t) => sum + t.experience, 0) / mockTeachers.length)} yrs
            </div>
            <p className="text-xs text-muted-foreground">Teaching experience</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockTeachers.reduce((sum, t) => sum + t.classes, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Active classes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Satisfaction</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(mockTeachers.reduce((sum, t) => sum + t.satisfaction, 0) / mockTeachers.length).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">Student rating</p>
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
                  placeholder="Search teachers by name, email, or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="lg:w-[180px]">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Mathematics">Mathematics</SelectItem>
                <SelectItem value="Science">Science</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Social Studies">Social Studies</SelectItem>
                <SelectItem value="Arts">Arts</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="lg:w-[150px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on-leave">On Leave</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Teachers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Faculty List ({filteredTeachers.length})</CardTitle>
          <CardDescription>
            Comprehensive overview of teaching staff and performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teacher</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Classes</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Satisfaction</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`} />
                        <AvatarFallback>{teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{teacher.name}</p>
                        <p className="text-sm text-muted-foreground">{teacher.subjects.join(', ')}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{teacher.department}</p>
                      <p className="text-sm text-muted-foreground">{teacher.experience} years exp.</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{teacher.classes}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{teacher.students}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getPerformanceColor(teacher.performance)}`}>
                      {teacher.performance}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium">{teacher.satisfaction}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(teacher.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedTeacher(teacher)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Teacher Profile - {teacher.name}</DialogTitle>
                            <DialogDescription>
                              Detailed information and performance analytics
                            </DialogDescription>
                          </DialogHeader>
                          {selectedTeacher && (
                            <div className="space-y-6">
                              {/* Basic Info */}
                              <div className="grid grid-cols-2 gap-6">
                                <div>
                                  <h4 className="font-medium mb-3">Contact Information</h4>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm">
                                      <Mail className="w-4 h-4 text-muted-foreground" />
                                      <span>{selectedTeacher.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                      <Phone className="w-4 h-4 text-muted-foreground" />
                                      <span>{selectedTeacher.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                      <Calendar className="w-4 h-4 text-muted-foreground" />
                                      <span>Joined: {new Date(selectedTeacher.joinDate).toLocaleDateString()}</span>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-3">Academic Details</h4>
                                  <div className="space-y-1 text-sm">
                                    <p><span className="font-medium">Department:</span> {selectedTeacher.department}</p>
                                    <p><span className="font-medium">Subjects:</span> {selectedTeacher.subjects.join(', ')}</p>
                                    <p><span className="font-medium">Experience:</span> {selectedTeacher.experience} years</p>
                                    <p><span className="font-medium">Schedule:</span> {selectedTeacher.schedule}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Performance Metrics */}
                              <div>
                                <h4 className="font-medium mb-3">Performance Metrics</h4>
                                <div className="grid grid-cols-3 gap-4">
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Teaching Performance</span>
                                      <span className="font-medium">{selectedTeacher.performance}%</span>
                                    </div>
                                    <Progress value={selectedTeacher.performance} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Student Satisfaction</span>
                                      <span className="font-medium">{selectedTeacher.satisfaction}/5.0</span>
                                    </div>
                                    <Progress value={selectedTeacher.satisfaction * 20} className="h-2" />
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-sm mb-1">
                                      <span>Class Load</span>
                                      <span className="font-medium">{selectedTeacher.classes} classes</span>
                                    </div>
                                    <Progress value={(selectedTeacher.classes / 8) * 100} className="h-2" />
                                  </div>
                                </div>
                              </div>

                              {/* Qualifications */}
                              <div>
                                <h4 className="font-medium mb-3">Qualifications</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedTeacher.qualifications.map((qual, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {qual}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              {/* Teaching Load */}
                              <div className="grid grid-cols-2 gap-4">
                                <Card>
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Current Load</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span>Classes:</span>
                                        <span className="font-medium">{selectedTeacher.classes}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Students:</span>
                                        <span className="font-medium">{selectedTeacher.students}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Avg per class:</span>
                                        <span className="font-medium">{Math.round(selectedTeacher.students / selectedTeacher.classes)}</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Status</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="space-y-2">
                                      {getStatusBadge(selectedTeacher.status)}
                                      <p className="text-xs text-muted-foreground mt-2">
                                        Last updated: {new Date().toLocaleDateString()}
                                      </p>
                                    </div>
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