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

/**
 * CORE DEPARTMENT DATA - Single source of truth
 * All other data (faculty, students, courses, KPIs, charts) derives from this
 */
export const MASTER_DEPARTMENTS: Department[] = [
  { id: 'cs', code: 'CS', name: 'Computer Science', description: 'Department of Computer Science and Software Engineering', headId: '4', facultyCount: 28, studentCount: 1247, courseCount: 42, budget: 45000000, campus: 'Islamabad', createdAt: '2000-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'engineering', code: 'ENG', name: 'Engineering', description: 'Faculty of Electrical, Mechanical, and Civil Engineering', headId: '5', facultyCount: 45, studentCount: 2100, courseCount: 68, budget: 120000000, campus: 'Islamabad', createdAt: '1998-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'business', code: 'BUS', name: 'Business Administration', description: 'School of Business and Management Sciences', headId: '6', facultyCount: 32, studentCount: 1850, courseCount: 38, budget: 35000000, campus: 'Lahore', createdAt: '2002-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'medicine', code: 'MED', name: 'Medicine & Health Sciences', description: 'College of Medicine and Allied Health Sciences', headId: '7', facultyCount: 58, studentCount: 980, courseCount: 45, budget: 200000000, campus: 'Islamabad', createdAt: '2005-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'pharmacy', code: 'PHARM', name: 'Pharmacy', description: 'Faculty of Pharmaceutical Sciences', headId: '8', facultyCount: 18, studentCount: 650, courseCount: 28, budget: 25000000, campus: 'Faisalabad', createdAt: '2008-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'arts', code: 'ART', name: 'Arts & Humanities', description: 'Faculty of Arts, Humanities, and Social Sciences', headId: '9', facultyCount: 22, studentCount: 1150, courseCount: 30, budget: 18000000, campus: 'Rawalpindi', createdAt: '2010-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'sciences', code: 'SCI', name: 'Natural Sciences', description: 'Faculty of Natural and Applied Sciences', headId: '10', facultyCount: 26, studentCount: 940, courseCount: 34, budget: 40000000, campus: 'Islamabad', createdAt: '2012-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: 'law', code: 'LAW', name: 'Law', description: 'Faculty of Law and Legal Studies', headId: '11', facultyCount: 15, studentCount: 480, courseCount: 22, budget: 22000000, campus: 'Lahore', createdAt: '2015-01-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
];

/**
 * Derived totals - computed from master departments
 */
export const TOTAL_STUDENTS = MASTER_DEPARTMENTS.reduce((sum, d) => sum + d.studentCount, 0); // 9404
export const TOTAL_FACULTY = MASTER_DEPARTMENTS.reduce((sum, d) => sum + d.facultyCount, 0); // 244

/**
 * MOCK USERS - Updated to match master departments
 */
export const mockUsers: User[] = [
  { id: '1', email: 'admin@riphah.edu.pk', name: 'Dr. Muhammad Ali', role: 'admin', avatar: undefined, createdAt: '2020-01-15T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '2', email: 'faculty.cs@riphah.edu.pk', name: 'Dr. Sarah Ahmed', role: 'faculty', departmentId: 'cs', createdAt: '2018-08-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '3', email: 'student001@riphah.edu.pk', name: 'Ali Khan', role: 'student', departmentId: 'cs', createdAt: '2022-09-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '4', email: 'dept.cs@riphah.edu.pk', name: 'Dr. Hassan Raza', role: 'department_head', departmentId: 'cs', createdAt: '2015-03-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '5', email: 'registrar@riphah.edu.pk', name: 'Tariq Mahmood', role: 'registrar', createdAt: '2017-06-10T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '6', email: 'dept.eng@riphah.edu.pk', name: 'Dr. Imran Malik', role: 'department_head', departmentId: 'engineering', createdAt: '2014-04-15T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '7', email: 'dept.bus@riphah.edu.pk', name: 'Dr. Ayesha Siddiqui', role: 'department_head', departmentId: 'business', createdAt: '2016-09-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '8', email: 'dept.med@riphah.edu.pk', name: 'Dr. Khalid Mahmood', role: 'department_head', departmentId: 'medicine', createdAt: '2012-02-15T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '9', email: 'dept.art@riphah.edu.pk', name: 'Dr. Sana Javed', role: 'department_head', departmentId: 'arts', createdAt: '2018-01-10T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '10', email: 'dept.sci@riphah.edu.pk', name: 'Dr. Faisal Iqbal', role: 'department_head', departmentId: 'sciences', createdAt: '2013-03-20T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '11', email: 'dept.law@riphah.edu.pk', name: 'Dr. Rabia Anwar', role: 'department_head', departmentId: 'law', createdAt: '2019-06-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '12', email: 'faculty.eng@riphah.edu.pk', name: 'Dr. Usman Tariq', role: 'faculty', departmentId: 'engineering', createdAt: '2019-02-12T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '13', email: 'faculty.bus@riphah.edu.pk', name: 'Dr. Ayesha Siddiqui', role: 'faculty', departmentId: 'business', createdAt: '2020-09-01T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
  { id: '14', email: 'faculty.med@riphah.edu.pk', name: 'Dr. Fatima Noor', role: 'faculty', departmentId: 'medicine', createdAt: '2021-01-20T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
];

// Export departments from master
export const mockDepartments = MASTER_DEPARTMENTS;

/**
 * COMPUTED DERIVED DATA - All KPIs and charts derive from master departments
 */

// Helper to get faculty distribution for charts
export const getFacultyDistribution = (): ChartDataPoint[] =>
  MASTER_DEPARTMENTS.map(d => ({ department: d.name, faculty: d.facultyCount }));

// Helper to get campus distribution
export const getCampusDistribution = (): ChartDataPoint[] => {
  const campusMap = new Map<string, number>();
  MASTER_DEPARTMENTS.forEach(d => {
    campusMap.set(d.campus, (campusMap.get(d.campus) || 0) + d.studentCount);
  });
  return Array.from(campusMap.entries()).map(([campus, students]) => ({ campus, students }));
};

// Helper to get enrollment by program (simplified)
export const getEnrollmentByProgram = (): ChartDataPoint[] => [
  { program: "BS Computer Science", students: 580 },
  { program: "BS Software Engineering", students: 320 },
  { program: "BS Data Science", students: 185 },
  { program: "MS Computer Science", students: 98 },
  { program: "PhD Computer Science", students: 42 },
  { program: "Diploma Programs", students: 22 },
];

/**
 * KPIs - Derived from master totals with consistent targets
 */
export const adminKPIs: KPIMetric[] = [
  { label: "Total Students", value: TOTAL_STUDENTS.toLocaleString(), change: "+3.2%", trend: "up", formula: "Count of all active enrolled students across all degree programs.", periodLabel: "vs Fall 2024", source: "Registrar Enrollment DB", target: "Target: 12,500", status: "on_track" },
  { label: "Active Faculty", value: TOTAL_FACULTY.toLocaleString(), change: "+1.8%", trend: "up", formula: "Full-time + visiting faculty with active teaching assignments.", periodLabel: "vs Fall 2024", source: "HR Faculty Roster", target: "Target: 240", status: "on_track" },
  { label: "Departments", value: String(MASTER_DEPARTMENTS.length), change: "0%", trend: "neutral", formula: "Total accredited academic departments across all faculties.", periodLabel: "vs FY 2023–24", source: "Academic Council Registry", target: "Target: 8", status: "on_track" },
  { label: "Campuses", value: "5", change: "0%", trend: "neutral", formula: "Operational campuses (Islamabad, Lahore, Faisalabad, Rawalpindi, Karachi).", periodLabel: "vs FY 2023–24", source: "Campus Operations", target: "Target: 5", status: "on_track" },
];

export const facultyKPIs: KPIMetric[] = [
  { label: "Active Courses", value: "5", change: "+1", trend: "up", formula: "Courses assigned to you for the current semester.", periodLabel: "vs Spring 2024", source: "Course Timetable System", target: "Target: 4–5", status: "on_track" },
  { label: "Total Students", value: "234", change: "+12", trend: "up", formula: "Sum of enrolled students across all your active sections.", periodLabel: "vs Spring 2024", source: "Registrar Enrollment DB", target: "Target: 220", status: "on_track" },
  { label: "Pending Grades", value: "18", change: "-5", trend: "down", formula: "Submitted assignments and exams awaiting final grade entry.", periodLabel: "vs last week", source: "LMS Gradebook", target: "Target: ≤ 10", status: "watch" },
  { label: "Office Hours", value: "6h/week", change: "0", trend: "neutral", formula: "Scheduled weekly student consultation hours.", periodLabel: "vs Spring 2024", source: "Faculty Schedule", target: "Target: 6h/week", status: "on_track" },
];

export const studentKPIs: KPIMetric[] = [
  { label: "Current GPA", value: "3.67", prefix: "", suffix: "/4.0", change: "+0.12", trend: "up", formula: "Total Grade Points earned divided by Total Credit Hours.", periodLabel: "vs Spring 2024", source: "Controller of Examinations", target: "Target: ≥ 3.50", status: "on_track" },
  { label: "Credits Earned", value: "96", change: "+15", trend: "up", formula: "Cumulative credit hours completed toward 130-credit degree.", periodLabel: "vs last term", source: "Academic Transcript", target: "Target: 90+", status: "on_track" },
  { label: "Attendance", value: "94%", change: "+2%", trend: "up", formula: "Classes attended divided by total classes held this term.", periodLabel: "vs last month", source: "Campus Attendance Portal", target: "Minimum: 75%", status: "on_track" },
  { label: "Courses This Term", value: "5", change: "0", trend: "neutral", formula: "Active registered courses for Fall 2024.", periodLabel: "vs Spring 2024", source: "Course Registration", target: "Load: 15 credits", status: "on_track" },
];

export const departmentKPIs: KPIMetric[] = [
  { label: "Faculty Members", value: "28", change: "+2", trend: "up", formula: "Active full-time and visiting faculty in this department.", periodLabel: "vs Fall 2024", source: "HR Faculty Roster", target: "Target: 26", status: "on_track" },
  { label: "Active Courses", value: "42", change: "+3", trend: "up", formula: "Courses currently offered by the department this semester.", periodLabel: "vs Spring 2024", source: "Department Catalog", target: "Target: 40", status: "on_track" },
  { label: "Enrolled Students", value: "1,247", change: "+87", trend: "up", formula: "Active students enrolled across BS, MS, and PhD programs.", periodLabel: "vs Fall 2024", source: "Registrar Enrollment DB", target: "Target: 1,200", status: "on_track" },
  { label: "Budget Utilization", value: "78%", change: "+5%", trend: "up", formula: "Spent + committed budget divided by annual department allocation.", periodLabel: "vs Q3 FY24", source: "Finance & Grants ERP", target: "Target: ≤ 85%", status: "on_track" },
];

export const analyticsKPIs: KPIMetric[] = [
  { label: "Total Enrollment", value: TOTAL_STUDENTS.toLocaleString(), change: "+3.2%", trend: "up", formula: "Active students across all campuses and degree levels.", periodLabel: "vs Fall 2024", source: "Registrar Enrollment DB", target: "Target: 12,500", status: "on_track" },
  { label: "Graduation Rate", value: "87.4%", change: "+1.2%", trend: "up", formula: "Students graduating on time divided by cohort size.", periodLabel: "vs 2023 cohort", source: "Institutional Research", target: "Target: ≥ 85%", status: "on_track" },
  { label: "Retention Rate", value: "92.1%", change: "+0.8%", trend: "up", formula: "Students returning from Year 1 to Year 2.", periodLabel: "vs 2023 cohort", source: "Institutional Research", target: "Target: ≥ 90%", status: "on_track" },
  { label: "Faculty Ratio", value: `1:${Math.round(TOTAL_STUDENTS / TOTAL_FACULTY)}`, change: "0%", trend: "neutral", formula: "Total active faculty compared to total enrolled students.", periodLabel: "vs Fall 2024", source: "HR & Registrar DB", target: "Target: ≤ 1:15", status: "on_track" },
];

/**
 * CHART DATA - Derived from master departments
 */
export const enrollmentTrends: ChartDataPoint[] = [
  { month: "Jan", students: Math.round(TOTAL_STUDENTS * 0.80) },
  { month: "Feb", students: Math.round(TOTAL_STUDENTS * 0.81) },
  { month: "Mar", students: Math.round(TOTAL_STUDENTS * 0.84) },
  { month: "Apr", students: Math.round(TOTAL_STUDENTS * 0.86) },
  { month: "May", students: Math.round(TOTAL_STUDENTS * 0.89) },
  { month: "Jun", students: Math.round(TOTAL_STUDENTS * 0.92) },
  { month: "Jul", students: Math.round(TOTAL_STUDENTS * 0.94) },
  { month: "Aug", students: Math.round(TOTAL_STUDENTS * 0.96) },
  { month: "Sep", students: Math.round(TOTAL_STUDENTS * 0.98) },
  { month: "Oct", students: Math.round(TOTAL_STUDENTS * 0.99) },
  { month: "Nov", students: Math.round(TOTAL_STUDENTS * 0.995) },
  { month: "Dec", students: TOTAL_STUDENTS },
];

export const facultyDistribution: ChartDataPoint[] = getFacultyDistribution();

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

export const enrollmentByProgram: ChartDataPoint[] = getEnrollmentByProgram();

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

export const departmentComparison: ChartDataPoint[] = MASTER_DEPARTMENTS.map(d => ({
  dept: d.name,
  students: d.studentCount,
  faculty: d.facultyCount,
}));

export const genderDistribution: ChartDataPoint[] = [
  { category: "Male", count: Math.round(TOTAL_STUDENTS * 0.53) },
  { category: "Female", count: Math.round(TOTAL_STUDENTS * 0.47) },
];

export const campusDistribution: ChartDataPoint[] = getCampusDistribution();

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
  { id: 'n1', title: "New Enrollment", message: "5 new students enrolled in CS301", type: "info", read: false, createdAt: "2024-12-04T10:30:00Z", link: "/dashboard/admin/enrollments" },
  { id: 'n2', title: "Grade Submission Deadline", message: "Fall 2024 grades due by Dec 20", type: "warning", read: false, createdAt: "2024-12-04T09:00:00Z", link: "/dashboard/faculty/grades" },
  { id: 'n3', title: "System Maintenance", message: "Scheduled maintenance on Dec 15, 2-4 AM", type: "info", read: true, createdAt: "2024-12-03T15:00:00Z" },
];

export const dashboardStats: DashboardStats = {
  totalStudents: TOTAL_STUDENTS,
  totalFaculty: TOTAL_FACULTY,
  totalDepartments: MASTER_DEPARTMENTS.length,
  totalCourses: MASTER_DEPARTMENTS.reduce((sum, d) => sum + d.courseCount, 0),
  totalCampuses: 5,
  graduationRate: 87.4,
  retentionRate: 92.1,
  facultyStudentRatio: `1:${Math.round(TOTAL_STUDENTS / TOTAL_FACULTY)}`,
};

export const demoCredentials = [
  { email: "admin@riphah.edu.pk", password: "admin123", role: "admin" as const, redirect: "/dashboard/admin", name: "Dr. Muhammad Ali (Admin)", description: "Full access to all dashboards" },
  { email: "faculty.cs@riphah.edu.pk", password: "faculty123", role: "faculty" as const, redirect: "/dashboard/faculty", name: "Dr. Sarah Ahmed (Faculty)", description: "Course management & grading" },
  { email: "student001@riphah.edu.pk", password: "student123", role: "student" as const, redirect: "/dashboard/student", name: "Ali Khan (Student)", description: "Academic portal & grades" },
  { email: "dept.cs@riphah.edu.pk", password: "dept123", role: "department_head" as const, redirect: "/dashboard/department/cs", name: "Dr. Hassan Raza (Dept Head)", description: "Department analytics & management" },
] as const;

export type DemoCredential = typeof demoCredentials[number];

// Keep mockFaculty, mockStudents, etc. for backward compatibility but derive from master
export const mockFaculty: Faculty[] = [
  { id: 'f1', userId: '2', employeeId: 'FAC-2018-001', departmentId: 'cs', designation: 'associate_professor', specialization: ['Machine Learning', 'Data Science', 'Computer Vision'], courses: ['CS301', 'CS401', 'CS450'], officeHours: [{ day: 'Monday', startTime: '10:00', endTime: '12:00', location: 'CS-301' }, { day: 'Wednesday', startTime: '14:00', endTime: '16:00', location: 'CS-301' }], phone: '+92-51-XXXXXXX', office: 'CS-301', hireDate: '2018-08-01', status: 'active' },
  { id: 'f2', userId: '12', employeeId: 'FAC-2019-005', departmentId: 'engineering', designation: 'professor', specialization: ['Power Systems', 'Renewable Energy'], courses: ['EE301', 'EE402'], officeHours: [{ day: 'Monday', startTime: '11:00', endTime: '13:00', location: 'ENG-104' }], phone: '+92-51-XXXXXXX', office: 'ENG-104', hireDate: '2019-02-12', status: 'active' },
  { id: 'f3', userId: '13', employeeId: 'FAC-2020-021', departmentId: 'business', designation: 'assistant_professor', specialization: ['Corporate Finance', 'FinTech'], courses: ['BUS205', 'BUS310'], officeHours: [{ day: 'Thursday', startTime: '10:00', endTime: '12:00', location: 'BUS-202' }], phone: '+92-42-XXXXXXX', office: 'BUS-202', hireDate: '2020-09-01', status: 'active' },
  { id: 'f4', userId: '14', employeeId: 'FAC-2021-011', departmentId: 'medicine', designation: 'assistant_professor', specialization: ['Clinical Medicine', 'Patient Care'], courses: ['MED301', 'MED310'], officeHours: [{ day: 'Tuesday', startTime: '09:00', endTime: '11:00', location: 'MED-101' }], phone: '+92-51-XXXXXXX', office: 'MED-101', hireDate: '2021-01-20', status: 'active' },
];

export const mockStudents: Student[] = [
  { id: 's1', userId: '3', studentId: 'CS-2022-001', departmentId: 'cs', program: 'BS Computer Science', batch: 2022, semester: 5, cgpa: 3.67, totalCredits: 96, status: 'active', enrollmentDate: '2022-09-01', expectedGraduation: '2026-06-15', advisorId: 'f1' },
];

export const mockCourses: Course[] = [
  { id: 'CS101', code: 'CS101', name: 'Introduction to Programming', description: 'Fundamentals of programming using Python', credits: 3, departmentId: 'cs', facultyId: 'f1', semester: 1, schedule: [{ day: 'Monday', startTime: '09:00', endTime: '10:30', room: 'CS-Lab1', type: 'lecture' }, { day: 'Wednesday', startTime: '09:00', endTime: '10:30', room: 'CS-Lab1', type: 'lab' }], prerequisites: [], capacity: 60, enrolled: 55, status: 'active' },
  { id: 'CS201', code: 'CS201', name: 'Data Structures & Algorithms', description: 'Advanced data structures and algorithm analysis', credits: 4, departmentId: 'cs', facultyId: 'f2', semester: 3, schedule: [{ day: 'Tuesday', startTime: '11:00', endTime: '12:30', room: 'CS-201', type: 'lecture' }, { day: 'Thursday', startTime: '11:00', endTime: '12:30', room: 'CS-201', type: 'lecture' }], prerequisites: ['CS101'], capacity: 50, enrolled: 48, status: 'active' },
];

export const mockEnrollments: Enrollment[] = [
  { id: 'e1', studentId: 's1', courseId: 'CS301', semester: 'Fall 2024', status: 'enrolled', enrolledAt: '2024-08-15T00:00:00Z' },
];

export const mockGrades: Grade[] = [
  { id: 'g1', enrollmentId: 'e1', assignmentScores: [{ assignmentId: 'a1', assignmentName: 'Assignment 1', maxScore: 100, obtainedScore: 88, weight: 0.15 }, { assignmentId: 'a2', assignmentName: 'Assignment 2', maxScore: 100, obtainedScore: 92, weight: 0.15 }, { assignmentId: 'a3', assignmentName: 'Project', maxScore: 100, obtainedScore: 85, weight: 0.20 }], midtermScore: 78, finalScore: 82, totalScore: 84.5, letterGrade: 'A-', gradePoints: 3.67, submittedAt: '2024-12-20T00:00:00Z', submittedBy: 'f1' },
];

export const enrollmentForecast: ChartDataPoint[] = [
  { period: "Q1 2025", low: 12900, projected: 13200, high: 13500 },
  { period: "Q2 2025", low: 13250, projected: 13650, high: 14100 },
  { period: "Q3 2025", low: 13600, projected: 14150, high: 14750 },
  { period: "Q4 2025", low: 13900, projected: 14600, high: 15300 },
];

export const actualVsTargetEnrollment: ChartDataPoint[] = [
  { dept: "Engineering", actual: 3200, target: 3100 },
  { dept: "Comp. Science", actual: 2800, target: 2650 },
  { dept: "Business", actual: 2100, target: 2150 },
  { dept: "Medicine", actual: 1800, target: 1750 },
  { dept: "Pharmacy", actual: 950, target: 1000 },
  { dept: "Arts", actual: 1200, target: 1450 },
];

export const retentionByCampus: ChartDataPoint[] = [
  { campus: "Islamabad", retention: 94.2 },
  { campus: "Lahore", retention: 92.8 },
  { campus: "Faisalabad", retention: 90.5 },
  { campus: "Rawalpindi", retention: 91.4 },
  { campus: "Karachi", retention: 88.9 },
];

export const graduationByDepartment: ChartDataPoint[] = [
  { dept: "Medicine", rate: 95.4 },
  { dept: "Comp. Science", rate: 91.2 },
  { dept: "Pharmacy", rate: 89.6 },
  { dept: "Engineering", rate: 88.1 },
  { dept: "Business", rate: 84.5 },
  { dept: "Arts", rate: 79.8 },
];

export interface NeedsAttentionItem {
  id: string;
  department: string;
  issue: string;
  metric: string;
  action: string;
  severity: "act" | "watch";
  href: string;
}

export const needsAttentionItems: NeedsAttentionItem[] = [
  {
    id: "na-1",
    department: "Arts",
    issue: "Enrollment at 58% capacity (250 students below target)",
    metric: "58% cap",
    action: "Launch Fall admissions outreach",
    severity: "act",
    href: "/dashboard/admin/departments",
  },
  {
    id: "na-2",
    department: "Medicine",
    issue: "Lab capacity at 92% — approaching maximum threshold",
    metric: "92% cap",
    action: "Schedule 2 additional lab sections",
    severity: "watch",
    href: "/dashboard/department/medicine",
  },
  {
    id: "na-3",
    department: "Karachi",
    issue: "Campus retention at 88.9% (1.1% below 90% target)",
    metric: "88.9% ret",
    action: "Review first-year advising",
    severity: "watch",
    href: "/dashboard/analytics",
  },
  {
    id: "na-4",
    department: "Pharmacy",
    issue: "Enrollment 50 students below target (950 vs 1,000)",
    metric: "-50 seats",
    action: "Open transfer intake window",
    severity: "watch",
    href: "/dashboard/department/pharmacy",
  },
];
