// Data types for Riphah University Dashboard

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  departmentId?: string;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'faculty' | 'student' | 'department_head' | 'registrar';

export interface Department {
  id: string;
  code: string;
  name: string;
  description: string;
  headId?: string;
  facultyCount: number;
  studentCount: number;
  courseCount: number;
  budget: number;
  campus: string;
  createdAt: string;
  updatedAt: string;
}

export interface Faculty {
  id: string;
  userId: string;
  employeeId: string;
  departmentId: string;
  designation: FacultyDesignation;
  specialization: string[];
  courses: string[];
  officeHours: OfficeHour[];
  phone?: string;
  office?: string;
  hireDate: string;
  status: 'active' | 'on_leave' | 'inactive';
}

export type FacultyDesignation =
  | 'professor'
  | 'associate_professor'
  | 'assistant_professor'
  | 'lecturer'
  | 'teaching_assistant'
  | 'visiting_faculty';

export interface OfficeHour {
  day: string;
  startTime: string;
  endTime: string;
  location: string;
}

export interface Student {
  id: string;
  userId: string;
  studentId: string;
  departmentId: string;
  program: string;
  batch: number;
  semester: number;
  cgpa: number;
  totalCredits: number;
  status: 'active' | 'graduated' | 'suspended' | 'on_leave';
  enrollmentDate: string;
  expectedGraduation: string;
  advisorId?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  departmentId: string;
  facultyId?: string;
  semester: number;
  schedule: ClassSchedule[];
  prerequisites: string[];
  capacity: number;
  enrolled: number;
  status: 'active' | 'archived' | 'pending';
}

export interface ClassSchedule {
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  type: 'lecture' | 'lab' | 'tutorial' | 'seminar';
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  semester: string;
  status: 'enrolled' | 'dropped' | 'completed' | 'failed';
  grade?: Grade;
  enrolledAt: string;
}

export interface Grade {
  id: string;
  enrollmentId: string;
  assignmentScores: AssignmentScore[];
  midtermScore?: number;
  finalScore?: number;
  totalScore: number;
  letterGrade: LetterGrade;
  gradePoints: number;
  submittedAt: string;
  submittedBy: string;
}

export interface AssignmentScore {
  assignmentId: string;
  assignmentName: string;
  maxScore: number;
  obtainedScore: number;
  weight: number;
}

export type LetterGrade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'F';

export interface KPIMetric {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  prefix?: string;
  suffix?: string;
  icon?: React.ReactNode;
  formula?: string;
  periodLabel?: string;
  source?: string;
  target?: string;
  status?: 'on_track' | 'watch' | 'act';
}

export interface ChartDataPoint {
  [key: string]: string | number;
}

export interface DashboardStats {
  totalStudents: number;
  totalFaculty: number;
  totalDepartments: number;
  totalCourses: number;
  totalCampuses: number;
  graduationRate: number;
  retentionRate: number;
  facultyStudentRatio: string;
}

export interface ActivityItem {
  id: string;
  action: string;
  user: string;
  department: string;
  time: string;
  type: 'enrollment' | 'grade' | 'course' | 'faculty' | 'budget' | 'system';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}