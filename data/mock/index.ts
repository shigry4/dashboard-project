// Mock data for Riphah University Dashboard

import type {
  Department,
  Faculty,
  Student,
  Course,
  Enrollment,
  Grade,
  KPIMetric,
  ChartDataPoint,
  DashboardStats,
  ActivityItem,
  Notification,
  User,
  UserRole
} from '@/data/types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@riphah.edu.pk',
    name: 'Dr. Muhammad Ali',
    role: 'admin',
    avatar: undefined,
    createdAt: '2020-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '2',
    email: 'faculty.cs@riphah.edu.pk',
    name: 'Dr. Sarah Ahmed',
    role: 'faculty',
    departmentId: 'cs',
    createdAt: '2018-08-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '3',
    email: 'student001@riphah.edu.pk',
    name: 'Ali Khan',
    role: 'student',
    departmentId: 'cs',
    createdAt: '2022-09-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '4',
    email: 'dept.cs@riphah.edu.pk',
    name: 'Dr. Hassan Raza',
    role: 'department_head',
    departmentId: 'cs',
    createdAt: '2015-03-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '5',
    email: 'registrar@riphah.edu.pk',
    name: 'Tariq Mahmood',
    role: 'registrar',
    createdAt: '2017-06-10T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '6',
    email: 'faculty.eng@riphah.edu.pk',
    name: 'Dr. Usman Tariq',
    role: 'faculty',
    departmentId: 'engineering',
    createdAt: '2019-02-12T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '7',
    email: 'faculty.bus@riphah.edu.pk',
    name: 'Dr. Ayesha Siddiqui',
    role: 'faculty',
    departmentId: 'business',
    createdAt: '2020-09-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '8',
    email: 'student002@riphah.edu.pk',
    name: 'Fatima Zahra',
    role: 'student',
    departmentId: 'engineering',
    createdAt: '2023-09-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '9',
    email: 'student003@riphah.edu.pk',
    name: 'Bilal Ahmed',
    role: 'student',
    departmentId: 'business',
    createdAt: '2021-09-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '10',
    email: 'student004@riphah.edu.pk',
    name: 'Zainab Malik',
    role: 'student',
    departmentId: 'medicine',
    createdAt: '2022-09-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '11',
    email: 'dept.eng@riphah.edu.pk',
    name: 'Dr. Kamran Qureshi',
    role: 'department_head',
    departmentId: 'engineering',
    createdAt: '2014-04-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '12',
    email: 'admin.ops@riphah.edu.pk',
    name: 'Sanaullah Khan',
    role: 'admin',
    createdAt: '2021-01-20T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
];

export const mockDepartments: Department[] = [
  {
    id: 'cs',
    code: 'CS',
    name: 'Computer Science',
    description: 'Department of Computer Science and Software Engineering',
    headId: '4',
    facultyCount: 28,
    studentCount: 1247,
    courseCount: 42,
    budget: 45000000,
    campus: 'Islamabad',
    createdAt: '2000-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'engineering',
    code: 'ENG',
    name: 'Engineering',
    description: 'Faculty of Electrical, Mechanical, and Civil Engineering',
    headId: '5',
    facultyCount: 45,
    studentCount: 2100,
    courseCount: 68,
    budget: 120000000,
    campus: 'Islamabad',
    createdAt: '1998-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'business',
    code: 'BUS',
    name: 'Business Administration',
    description: 'School of Business and Management Sciences',
    headId: '6',
    facultyCount: 32,
    studentCount: 1850,
    courseCount: 38,
    budget: 35000000,
    campus: 'Lahore',
    createdAt: '2002-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'medicine',
    code: 'MED',
    name: 'Medicine & Health Sciences',
    description: 'College of Medicine and Allied Health Sciences',
    headId: '7',
    facultyCount: 58,
    studentCount: 980,
    courseCount: 45,
    budget: 200000000,
    campus: 'Islamabad',
    createdAt: '2005-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'pharmacy',
    code: 'PHARM',
    name: 'Pharmacy',
    description: 'Faculty of Pharmaceutical Sciences',
    headId: '8',
    facultyCount: 18,
    studentCount: 650,
    courseCount: 28,
    budget: 25000000,
    campus: 'Faisalabad',
    createdAt: '2008-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
];

export const mockFaculty: Faculty[] = [
  {
    id: 'f1',
    userId: '2',
    employeeId: 'FAC-2018-001',
    departmentId: 'cs',
    designation: 'associate_professor',
    specialization: ['Machine Learning', 'Data Science', 'Computer Vision'],
    courses: ['CS301', 'CS401', 'CS450'],
    officeHours: [
      { day: 'Monday', startTime: '10:00', endTime: '12:00', location: 'CS-301' },
      { day: 'Wednesday', startTime: '14:00', endTime: '16:00', location: 'CS-301' },
    ],
    phone: '+92-51-XXXXXXX',
    office: 'CS-301',
    hireDate: '2018-08-01',
    status: 'active',
  },
  {
    id: 'f2',
    userId: 'f2',
    employeeId: 'FAC-2019-005',
    departmentId: 'cs',
    designation: 'assistant_professor',
    specialization: ['Software Engineering', 'Agile Methods'],
    courses: ['CS201', 'CS350'],
    officeHours: [
      { day: 'Tuesday', startTime: '11:00', endTime: '13:00', location: 'CS-205' },
      { day: 'Thursday', startTime: '11:00', endTime: '13:00', location: 'CS-205' },
    ],
    phone: '+92-51-XXXXXXX',
    office: 'CS-205',
    hireDate: '2019-01-15',
    status: 'active',
  },
  {
    id: 'f3',
    userId: '6',
    employeeId: 'FAC-2019-012',
    departmentId: 'engineering',
    designation: 'professor',
    specialization: ['Power Systems', 'Renewable Energy'],
    courses: ['EE301', 'EE402'],
    officeHours: [
      { day: 'Monday', startTime: '11:00', endTime: '13:00', location: 'ENG-104' },
    ],
    phone: '+92-51-XXXXXXX',
    office: 'ENG-104',
    hireDate: '2019-02-12',
    status: 'active',
  },
  {
    id: 'f4',
    userId: '7',
    employeeId: 'FAC-2020-021',
    departmentId: 'business',
    designation: 'assistant_professor',
    specialization: ['Corporate Finance', 'FinTech'],
    courses: ['BUS205', 'BUS310'],
    officeHours: [
      { day: 'Thursday', startTime: '10:00', endTime: '12:00', location: 'BUS-202' },
    ],
    phone: '+92-42-XXXXXXX',
    office: 'BUS-202',
    hireDate: '2020-09-01',
    status: 'active',
  },
];

export const mockStudents: Student[] = [
  {
    id: 's1',
    userId: '3',
    studentId: 'CS-2022-001',
    departmentId: 'cs',
    program: 'BS Computer Science',
    batch: 2022,
    semester: 5,
    cgpa: 3.67,
    totalCredits: 96,
    status: 'active',
    enrollmentDate: '2022-09-01',
    expectedGraduation: '2026-06-15',
    advisorId: 'f1',
  },
  {
    id: 's2',
    userId: 's2',
    studentId: 'CS-2022-045',
    departmentId: 'cs',
    program: 'BS Computer Science',
    batch: 2022,
    semester: 5,
    cgpa: 3.42,
    totalCredits: 93,
    status: 'active',
    enrollmentDate: '2022-09-01',
    expectedGraduation: '2026-06-15',
    advisorId: 'f1',
  },
  {
    id: 's3',
    userId: '8',
    studentId: 'ENG-2023-014',
    departmentId: 'engineering',
    program: 'BS Electrical Engineering',
    batch: 2023,
    semester: 3,
    cgpa: 3.78,
    totalCredits: 54,
    status: 'active',
    enrollmentDate: '2023-09-01',
    expectedGraduation: '2027-06-15',
    advisorId: 'f3',
  },
  {
    id: 's4',
    userId: '9',
    studentId: 'BUS-2021-089',
    departmentId: 'business',
    program: 'BBA (Hons)',
    batch: 2021,
    semester: 7,
    cgpa: 3.51,
    totalCredits: 112,
    status: 'active',
    enrollmentDate: '2021-09-01',
    expectedGraduation: '2025-06-15',
    advisorId: 'f4',
  },
  {
    id: 's5',
    userId: '10',
    studentId: 'MED-2022-033',
    departmentId: 'medicine',
    program: 'MBBS',
    batch: 2022,
    semester: 5,
    cgpa: 3.84,
    totalCredits: 98,
    status: 'active',
    enrollmentDate: '2022-09-01',
    expectedGraduation: '2027-06-15',
  },
];

export const mockCourses: Course[] = [
  {
    id: 'CS101',
    code: 'CS101',
    name: 'Introduction to Programming',
    description: 'Fundamentals of programming using Python',
    credits: 3,
    departmentId: 'cs',
    facultyId: 'f1',
    semester: 1,
    schedule: [
      { day: 'Monday', startTime: '09:00', endTime: '10:30', room: 'CS-Lab1', type: 'lecture' },
      { day: 'Wednesday', startTime: '09:00', endTime: '10:30', room: 'CS-Lab1', type: 'lab' },
    ],
    prerequisites: [],
    capacity: 60,
    enrolled: 55,
    status: 'active',
  },
  {
    id: 'CS201',
    code: 'CS201',
    name: 'Data Structures & Algorithms',
    description: 'Advanced data structures and algorithm analysis',
    credits: 4,
    departmentId: 'cs',
    facultyId: 'f2',
    semester: 3,
    schedule: [
      { day: 'Tuesday', startTime: '11:00', endTime: '12:30', room: 'CS-201', type: 'lecture' },
      { day: 'Thursday', startTime: '11:00', endTime: '12:30', room: 'CS-201', type: 'lecture' },
    ],
    prerequisites: ['CS101'],
    capacity: 50,
    enrolled: 48,
    status: 'active',
  },
  {
    id: 'CS301',
    code: 'CS301',
    name: 'Machine Learning',
    description: 'Introduction to machine learning algorithms and applications',
    credits: 3,
    departmentId: 'cs',
    facultyId: 'f1',
    semester: 5,
    schedule: [
      { day: 'Monday', startTime: '14:00', endTime: '15:30', room: 'CS-301', type: 'lecture' },
      { day: 'Friday', startTime: '10:00', endTime: '11:30', room: 'CS-Lab2', type: 'lab' },
    ],
    prerequisites: ['CS201', 'MATH201'],
    capacity: 40,
    enrolled: 35,
    status: 'active',
  },
];

export const mockEnrollments: Enrollment[] = [
  {
    id: 'e1',
    studentId: 's1',
    courseId: 'CS301',
    semester: 'Fall 2024',
    status: 'enrolled',
    enrolledAt: '2024-08-15T00:00:00Z',
  },
  {
    id: 'e2',
    studentId: 's1',
    courseId: 'CS350',
    semester: 'Fall 2024',
    status: 'enrolled',
    enrolledAt: '2024-08-15T00:00:00Z',
  },
];

export const mockGrades: Grade[] = [
  {
    id: 'g1',
    enrollmentId: 'e1',
    assignmentScores: [
      { assignmentId: 'a1', assignmentName: 'Assignment 1', maxScore: 100, obtainedScore: 88, weight: 0.15 },
      { assignmentId: 'a2', assignmentName: 'Assignment 2', maxScore: 100, obtainedScore: 92, weight: 0.15 },
      { assignmentId: 'a3', assignmentName: 'Project', maxScore: 100, obtainedScore: 85, weight: 0.20 },
    ],
    midtermScore: 78,
    finalScore: 82,
    totalScore: 84.5,
    letterGrade: 'A-',
    gradePoints: 3.67,
    submittedAt: '2024-12-20T00:00:00Z',
    submittedBy: 'f1',
  },
];

export const adminKPIs: KPIMetric[] = [
  { label: "Total Students", value: "12,847" as const, change: "+3.2%" as const, trend: "up" as const },
  { label: "Active Faculty", value: "892" as const, change: "+1.8%" as const, trend: "up" as const },
  { label: "Departments", value: "14" as const, change: "0%" as const, trend: "neutral" as const },
  { label: "Campuses", value: "5" as const, change: "0%" as const, trend: "neutral" as const },
];

export const facultyKPIs: KPIMetric[] = [
  { label: "Active Courses", value: "5" as const, change: "+1" as const, trend: "up" as const },
  { label: "Total Students", value: "234" as const, change: "+12" as const, trend: "up" as const },
  { label: "Pending Grades", value: "18" as const, change: "-5" as const, trend: "down" as const },
  { label: "Office Hours", value: "6h/week" as const, change: "0" as const, trend: "neutral" as const },
];

export const studentKPIs: KPIMetric[] = [
  { label: "Current GPA", value: "3.67" as const, prefix: "" as const, suffix: "/4.0" as const, change: "+0.12" as const, trend: "up" as const },
  { label: "Credits Earned", value: "96" as const, change: "+15" as const, trend: "up" as const },
  { label: "Attendance", value: "94%" as const, change: "+2%" as const, trend: "up" as const },
  { label: "Courses This Term", value: "5" as const, change: "0" as const, trend: "neutral" as const },
];

export const departmentKPIs: KPIMetric[] = [
  { label: "Faculty Members", value: "28" as const, change: "+2" as const, trend: "up" as const },
  { label: "Active Courses", value: "42" as const, change: "+3" as const, trend: "up" as const },
  { label: "Enrolled Students", value: "1,247" as const, change: "+87" as const, trend: "up" as const },
  { label: "Budget Utilization", value: "78%" as const, change: "+5%" as const, trend: "up" as const },
];

export const analyticsKPIs: KPIMetric[] = [
  { label: "Total Enrollment", value: "12,847" as const, change: "+3.2%" as const, trend: "up" as const },
  { label: "Graduation Rate", value: "87.4%" as const, change: "+1.2%" as const, trend: "up" as const },
  { label: "Retention Rate", value: "92.1%" as const, change: "+0.8%" as const, trend: "up" as const },
  { label: "Faculty Ratio", value: "1:14" as const, change: "0%" as const, trend: "neutral" as const },
];

export const enrollmentTrends: ChartDataPoint[] = [
  { month: "Jan", students: 10200 },
  { month: "Feb", students: 10450 },
  { month: "Mar", students: 10800 },
  { month: "Apr", students: 11100 },
  { month: "May", students: 11500 },
  { month: "Jun", students: 11900 },
  { month: "Jul", students: 12100 },
  { month: "Aug", students: 12400 },
  { month: "Sep", students: 12650 },
  { month: "Oct", students: 12780 },
  { month: "Nov", students: 12820 },
  { month: "Dec", students: 12847 },
];

export const facultyDistribution: ChartDataPoint[] = [
  { department: "Engineering", faculty: 180 },
  { department: "Computer Science", faculty: 165 },
  { department: "Business", faculty: 142 },
  { department: "Medicine", faculty: 128 },
  { department: "Arts & Humanities", faculty: 98 },
  { department: "Sciences", faculty: 89 },
  { department: "Pharmacy", faculty: 54 },
  { department: "Others", faculty: 36 },
];

export const courseEnrollment: ChartDataPoint[] = [
  { course: "CS101", students: 45 },
  { course: "CS201", students: 38 },
  { course: "CS301", students: 32 },
  { course: "CS401", students: 28 },
  { course: "CS450", students: 22 },
  { course: "CS499", students: 15 },
];

export const gradeDistribution: ChartDataPoint[] = [
  { grade: "A", count: 42 },
  { grade: "B", count: 68 },
  { grade: "C", count: 55 },
  { grade: "D", count: 23 },
  { grade: "F", count: 12 },
];

export const studentGPATrend: ChartDataPoint[] = [
  { term: "Fall 2022", gpa: 3.2 },
  { term: "Spring 2023", gpa: 3.4 },
  { term: "Fall 2023", gpa: 3.55 },
  { term: "Spring 2024", gpa: 3.67 },
];

export const coursePerformance: ChartDataPoint[] = [
  { course: "CS301", grade: 3.7 },
  { course: "MATH201", grade: 3.3 },
  { course: "PHYS101", grade: 3.5 },
  { course: "ENG101", grade: 3.8 },
  { course: "HUM101", grade: 3.9 },
];

export const enrollmentByProgram: ChartDataPoint[] = [
  { program: "BS Computer Science", students: 580 },
  { program: "BS Software Engineering", students: 320 },
  { program: "BS Data Science", students: 185 },
  { program: "MS Computer Science", students: 98 },
  { program: "PhD Computer Science", students: 42 },
  { program: "Diploma Programs", students: 22 },
];

export const facultyWorkload: ChartDataPoint[] = [
  { faculty: "Dr. Ahmed", courses: 4, students: 120 },
  { faculty: "Dr. Sarah", courses: 3, students: 95 },
  { faculty: "Dr. Hassan", courses: 4, students: 110 },
  { faculty: "Dr. Fatima", courses: 2, students: 65 },
  { faculty: "Dr. Ali", courses: 3, students: 88 },
  { faculty: "Dr. Ayesha", courses: 4, students: 130 },
];

export const enrollment5Years: ChartDataPoint[] = [
  { year: "2020", undergraduate: 8200, graduate: 1800, phd: 300 },
  { year: "2021", undergraduate: 8900, graduate: 2100, phd: 350 },
  { year: "2022", undergraduate: 9800, graduate: 2400, phd: 420 },
  { year: "2023", undergraduate: 10800, graduate: 2800, phd: 480 },
  { year: "2024", undergraduate: 11500, graduate: 3200, phd: 547 },
];

export const departmentComparison: ChartDataPoint[] = [
  { dept: "Engineering", students: 3200, faculty: 180 },
  { dept: "Comp. Science", students: 2800, faculty: 165 },
  { dept: "Business", students: 2100, faculty: 142 },
  { dept: "Medicine", students: 1800, faculty: 128 },
  { dept: "Pharmacy", students: 950, faculty: 54 },
  { dept: "Arts", students: 1200, faculty: 98 },
];

export const genderDistribution: ChartDataPoint[] = [
  { category: "Male", count: 6840 },
  { category: "Female", count: 6007 },
];

export const campusDistribution: ChartDataPoint[] = [
  { campus: "Islamabad", students: 4200 },
  { campus: "Lahore", students: 3800 },
  { campus: "Faisalabad", students: 2100 },
  { campus: "Rawalpindi", students: 1800 },
  { campus: "Karachi", students: 947 },
];

export const academicPerformance: ChartDataPoint[] = [
  { dept: "Engineering", avgGPA: 3.42, passRate: 91.2 },
  { dept: "Comp. Science", avgGPA: 3.58, passRate: 94.5 },
  { dept: "Business", avgGPA: 3.35, passRate: 89.8 },
  { dept: "Medicine", avgGPA: 3.65, passRate: 96.1 },
  { dept: "Pharmacy", avgGPA: 3.48, passRate: 92.3 },
  { dept: "Arts", avgGPA: 3.28, passRate: 87.6 },
];

export const financialOverview: ChartDataPoint[] = [
  { category: "Tuition", amount: 450 },
  { category: "Grants", amount: 180 },
  { category: "Research", amount: 120 },
  { category: "Endowment", amount: 80 },
  { category: "Other", amount: 50 },
];

export const mockActivity: ActivityItem[] = [
  { id: "1", action: "New student enrolled", user: "Ahmed Khan", department: "Computer Science", time: "2 min ago", type: "enrollment" },
  { id: "2", action: "Course created", user: "Dr. Sarah Ali", department: "Engineering", time: "15 min ago", type: "course" },
  { id: "3", action: "Grade submitted", user: "Prof. Hassan", department: "Business", time: "1 hour ago", type: "grade" },
  { id: "4", action: "New faculty hired", user: "Dr. Fatima", department: "Medicine", time: "3 hours ago", type: "faculty" },
  { id: "5", action: "Department budget approved", user: "Admin", department: "Administration", time: "5 hours ago", type: "budget" },
];

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    title: "New Enrollment",
    message: "5 new students enrolled in CS301",
    type: "info",
    read: false,
    createdAt: "2024-12-04T10:30:00Z",
    link: "/dashboard/admin/enrollments",
  },
  {
    id: 'n2',
    title: "Grade Submission Deadline",
    message: "Fall 2024 grades due by Dec 20",
    type: "warning",
    read: false,
    createdAt: "2024-12-04T09:00:00Z",
    link: "/dashboard/faculty/grades",
  },
  {
    id: 'n3',
    title: "System Maintenance",
    message: "Scheduled maintenance on Dec 15, 2-4 AM",
    type: "info",
    read: true,
    createdAt: "2024-12-03T15:00:00Z",
  },
];

export const dashboardStats: DashboardStats = {
  totalStudents: 12847,
  totalFaculty: 892,
  totalDepartments: 14,
  totalCourses: 456,
  totalCampuses: 5,
  graduationRate: 87.4,
  retentionRate: 92.1,
  facultyStudentRatio: "1:14",
};

/**
 * Demo login credentials for testing
 * All passwords are: <role>123
 */
export const demoCredentials = [
  {
    email: "admin@university.edu.pk",
    password: "admin123",
    role: "admin" as const,
    redirect: "/dashboard/admin",
    name: "Dr. Muhammad Ali (Admin)",
    description: "Full access to all dashboards",
  },
  {
    email: "faculty@university.edu.pk",
    password: "faculty123",
    role: "faculty" as const,
    redirect: "/dashboard/faculty",
    name: "Dr. Sarah Ahmed (Faculty)",
    description: "Course management & grading",
  },
  {
    email: "student@university.edu.pk",
    password: "student123",
    role: "student" as const,
    redirect: "/dashboard/student",
    name: "Ali Khan (Student)",
    description: "Academic portal & grades",
  },
  {
    email: "dept@university.edu.pk",
    password: "dept123",
    role: "department_head" as const,
    redirect: "/dashboard/department/cs",
    name: "Dr. Hassan Raza (Dept Head)",
    description: "Department analytics & management",
  },
] as const;

export type DemoCredential = typeof demoCredentials[number];