// Supplementary mock data for the per-role dashboard sections.
// These back the sub-pages referenced in each dashboard's sidebar navigation.
// ALL DATA DERIVED FROM MASTER DATA IN data/mock/index.ts

import type { ChartDataPoint, KPIMetric } from "@/data/types";
import { MASTER_DEPARTMENTS } from "./index";

/* =========================================================================
 * ADMIN SECTIONS
 * ======================================================================= */

// ---- Admin: Departments ----
export interface AdminDepartmentRow {
  id: string;
  code: string;
  name: string;
  head: string;
  faculty: number;
  students: number;
  courses: number;
  budget: number; // PKR millions
  campus: string;
  utilization: number; // % budget utilized
  status: "Active" | "Review" | "Accredited";
}

const DEPARTMENT_HEADS: Record<string, string> = {
  cs: "Dr. Hassan Raza",
  engineering: "Dr. Imran Malik",
  business: "Dr. Ayesha Siddiqui",
  medicine: "Dr. Khalid Mahmood",
  pharmacy: "Dr. Nadia Khan",
  arts: "Dr. Sana Javed",
  sciences: "Dr. Faisal Iqbal",
  law: "Dr. Rabia Anwar",
};

const DEPARTMENT_STATUS: Record<string, "Active" | "Review" | "Accredited"> = {
  cs: "Accredited",
  engineering: "Accredited",
  business: "Active",
  medicine: "Accredited",
  pharmacy: "Active",
  arts: "Review",
  sciences: "Active",
  law: "Active",
};

export const adminDepartmentRows: AdminDepartmentRow[] = MASTER_DEPARTMENTS.map(d => ({
  id: d.id,
  code: d.code,
  name: d.name,
  head: DEPARTMENT_HEADS[d.id] || "TBD",
  faculty: d.facultyCount,
  students: d.studentCount,
  courses: d.courseCount,
  budget: d.budget / 1000000,
  campus: d.campus,
  utilization: Math.floor(Math.random() * 20) + 60,
  status: DEPARTMENT_STATUS[d.id] || "Active",
}));

// ---- Admin: Settings ----
export interface AdminSettings {
  university: {
    name: string;
    shortName: string;
    motto: string;
    address: string;
    email: string;
    phone: string;
    timezone: string;
  };
  academic: {
    currentYear: string;
    semester: string;
    startDate: string;
    endDate: string;
    gradingScheme: string;
    passingScore: number;
  };
  notifications: {
    emailEnabled: boolean;
    smsEnabled: boolean;
    enrollmentAlerts: boolean;
    gradeAlerts: boolean;
    budgetAlerts: boolean;
  };
  security: {
    twoFactor: boolean;
    sessionTimeout: number; // minutes
    passwordPolicy: string;
  };
}

export const adminSettings: AdminSettings = {
  university: {
    name: "Riphah International University",
    shortName: "RIU",
    motto: "Entering to Learn, Going out to Serve",
    address: "Sector I-14, Hajj Complex, Islamabad, Pakistan",
    email: "info@riphah.edu.pk",
    phone: "+92-51-844-8000",
    timezone: "PKT (UTC+5)",
  },
  academic: {
    currentYear: "2024-2025",
    semester: "Fall 2024",
    startDate: "2024-09-01",
    endDate: "2025-01-15",
    gradingScheme: "4.0 Scale (A+ to F)",
    passingScore: 50,
  },
  notifications: {
    emailEnabled: true,
    smsEnabled: false,
    enrollmentAlerts: true,
    gradeAlerts: true,
    budgetAlerts: true,
  },
  security: {
    twoFactor: true,
    sessionTimeout: 30,
    passwordPolicy: "Strong (8+ chars, mixed case, number)",
  },
};

/* =========================================================================
 * FACULTY SECTIONS
 * ======================================================================= */

// ---- Faculty: My Courses ----
export interface FacultyCourse {
  id: string;
  code: string;
  name: string;
  credits: number;
  enrolled: number;
  capacity: number;
  semester: string;
  schedule: string;
  room: string;
  status: "active" | "draft" | "completed";
  progress: number; // % of course completed
}

export const facultyCourseList: FacultyCourse[] = [
  { id: "CS101", code: "CS101", name: "Introduction to Programming", credits: 3, enrolled: 55, capacity: 60, semester: "Fall 2024", schedule: "Mon & Wed 09:00-10:30", room: "CS-Lab1", status: "active", progress: 72 },
  { id: "CS201", code: "CS201", name: "Data Structures & Algorithms", credits: 4, enrolled: 48, capacity: 50, semester: "Fall 2024", schedule: "Tue & Thu 11:00-12:30", room: "CS-201", status: "active", progress: 65 },
  { id: "CS301", code: "CS301", name: "Machine Learning", credits: 3, enrolled: 35, capacity: 40, semester: "Fall 2024", schedule: "Mon 14:00-15:30 & Fri 10:00-11:30", room: "CS-301", status: "active", progress: 80 },
  { id: "CS401", code: "CS401", name: "Artificial Intelligence", credits: 3, enrolled: 28, capacity: 35, semester: "Fall 2024", schedule: "Tue & Thu 14:00-15:30", room: "CS-305", status: "active", progress: 58 },
  { id: "CS450", code: "CS450", name: "Deep Learning", credits: 3, enrolled: 22, capacity: 30, semester: "Fall 2024", schedule: "Wed 09:00-10:30 & Fri 14:00-15:30", room: "CS-Lab2", status: "draft", progress: 40 },
];

// ---- Faculty: Students ----
export interface FacultyStudent {
  id: string;
  name: string;
  studentId: string;
  course: string;
  program: string;
  semester: number;
  attendance: number;
  currentGrade: string;
  status: "active" | "at_risk" | "excellent";
}

export const facultyStudentList: FacultyStudent[] = [
  { id: "s1", name: "Ali Khan", studentId: "CS-2022-001", course: "CS301", program: "BS Computer Science", semester: 5, attendance: 96, currentGrade: "A", status: "excellent" },
  { id: "s2", name: "Sara Ahmed", studentId: "CS-2022-045", course: "CS301", program: "BS Computer Science", semester: 5, attendance: 91, currentGrade: "A-", status: "active" },
  { id: "s3", name: "Hassan Ali", studentId: "CS-2023-012", course: "CS201", program: "BS Computer Science", semester: 3, attendance: 88, currentGrade: "B+", status: "active" },
  { id: "s4", name: "Fatima Zahra", studentId: "CS-2022-078", course: "CS301", program: "BS Software Engineering", semester: 5, attendance: 84, currentGrade: "B", status: "active" },
  { id: "s5", name: "Usman Tariq", studentId: "CS-2023-031", course: "CS201", program: "BS Computer Science", semester: 3, attendance: 72, currentGrade: "C", status: "at_risk" },
  { id: "s6", name: "Ayesha Noor", studentId: "CS-2022-090", course: "CS401", program: "BS Data Science", semester: 5, attendance: 95, currentGrade: "A", status: "excellent" },
  { id: "s7", name: "Bilal Ahmed", studentId: "CS-2023-056", course: "CS201", program: "BS Computer Science", semester: 3, attendance: 79, currentGrade: "B-", status: "active" },
  { id: "s8", name: "Mariam Saeed", studentId: "CS-2022-102", course: "CS401", program: "BS Software Engineering", semester: 5, attendance: 90, currentGrade: "A-", status: "active" },
  { id: "s9", name: "Hamza Sheikh", studentId: "CS-2023-067", course: "CS201", program: "BS Computer Science", semester: 3, attendance: 68, currentGrade: "D", status: "at_risk" },
  { id: "s10", name: "Zainab Riaz", studentId: "CS-2022-110", course: "CS301", program: "BS Computer Science", semester: 5, attendance: 93, currentGrade: "A", status: "excellent" },
];

// ---- Faculty: Grades / Gradebook ----
export interface GradebookEntry {
  id: string;
  student: string;
  studentId: string;
  course: string;
  assignment: number; // weighted %
  midterm: number;
  final: number;
  total: number;
  letter: string;
  status: "draft" | "submitted";
}

export const facultyGradebook: GradebookEntry[] = [
  { id: "g1", student: "Ali Khan", studentId: "CS-2022-001", course: "CS301", assignment: 88, midterm: 78, final: 82, total: 84.5, letter: "A-", status: "submitted" },
  { id: "g2", student: "Sara Ahmed", studentId: "CS-2022-045", course: "CS301", assignment: 92, midterm: 85, final: 88, total: 89.2, letter: "A", status: "submitted" },
  { id: "g3", student: "Hassan Ali", studentId: "CS-2023-012", course: "CS201", assignment: 78, midterm: 72, final: 75, total: 75.8, letter: "B+", status: "draft" },
  { id: "g4", student: "Fatima Zahra", studentId: "CS-2022-078", course: "CS301", assignment: 81, midterm: 74, final: 77, total: 78.4, letter: "B", status: "draft" },
  { id: "g5", student: "Usman Tariq", studentId: "CS-2023-031", course: "CS201", assignment: 64, midterm: 58, final: 61, total: 61.3, letter: "C", status: "draft" },
  { id: "g6", student: "Ayesha Noor", studentId: "CS-2022-090", course: "CS401", assignment: 90, midterm: 86, final: 91, total: 89.5, letter: "A", status: "submitted" },
  { id: "g7", student: "Bilal Ahmed", studentId: "CS-2023-056", course: "CS201", assignment: 71, midterm: 66, final: 69, total: 69.2, letter: "B-", status: "draft" },
  { id: "g8", student: "Mariam Saeed", studentId: "CS-2022-102", course: "CS401", assignment: 87, midterm: 82, final: 84, total: 84.8, letter: "A-", status: "submitted" },
  { id: "g9", student: "Hamza Sheikh", studentId: "CS-2023-067", course: "CS201", assignment: 52, midterm: 45, final: 48, total: 48.6, letter: "D", status: "draft" },
  { id: "g10", student: "Zainab Riaz", studentId: "CS-2022-110", course: "CS301", assignment: 94, midterm: 90, final: 92, total: 92.2, letter: "A", status: "submitted" },
];

// ---- Faculty: Schedule ----
export interface FacultyScheduleDay {
  day: string;
  sessions: { course: string; time: string; room: string; type: string }[];
}

export const facultySchedule: FacultyScheduleDay[] = [
  { day: "Monday", sessions: [ { course: "CS101", time: "09:00-10:30", room: "CS-Lab1", type: "Lecture" }, { course: "CS301", time: "14:00-15:30", room: "CS-301", type: "Lecture" } ] },
  { day: "Tuesday", sessions: [ { course: "CS201", time: "11:00-12:30", room: "CS-201", type: "Lecture" }, { course: "CS401", time: "14:00-15:30", room: "CS-305", type: "Lecture" } ] },
  { day: "Wednesday", sessions: [ { course: "CS101", time: "09:00-10:30", room: "CS-Lab1", type: "Lab" }, { course: "CS450", time: "09:00-10:30", room: "CS-Lab2", type: "Lecture" } ] },
  { day: "Thursday", sessions: [ { course: "CS201", time: "11:00-12:30", room: "CS-201", type: "Lecture" }, { course: "CS401", time: "14:00-15:30", room: "CS-305", type: "Lecture" } ] },
  { day: "Friday", sessions: [ { course: "CS301", time: "10:00-11:30", room: "CS-Lab2", type: "Lab" }, { course: "CS450", time: "14:00-15:30", room: "CS-Lab2", type: "Lab" } ] },
];

// ---- Faculty: Analytics ----
export const facultyAnalyticsKPIs: KPIMetric[] = [
  {
    label: "Avg Student Grade",
    value: "B+",
    change: "+0.3" as const,
    trend: "up" as const,
    formula: "Mean letter grade across all graded assessments in your active courses.",
    periodLabel: "vs Spring 2024",
    source: "LMS Gradebook",
    target: "Target: ≥ B",
    status: "on_track",
  },
  {
    label: "Pass Rate",
    value: "94.2%",
    change: "+1.5%" as const,
    trend: "up" as const,
    formula: "Students scoring ≥ 50% divided by total graded students.",
    periodLabel: "vs Spring 2024",
    source: "Controller of Examinations",
    target: "Target: ≥ 90%",
    status: "on_track",
  },
  {
    label: "Attendance Rate",
    value: "87.5%",
    change: "+2.1%" as const,
    trend: "up" as const,
    formula: "Total attended class sessions divided by scheduled sessions.",
    periodLabel: "vs last month",
    source: "Campus Attendance Portal",
    target: "Target: ≥ 85%",
    status: "on_track",
  },
  {
    label: "Assignments Graded",
    value: "214",
    change: "+32" as const,
    trend: "up" as const,
    formula: "Total submissions graded this semester across your sections.",
    periodLabel: "vs last month",
    source: "LMS Gradebook",
    target: "Target: 100% on time",
    status: "on_track",
  },
];

export const facultyGradeTrend: ChartDataPoint[] = [
  { week: "W1", avgScore: 68 },
  { week: "W2", avgScore: 71 },
  { week: "W3", avgScore: 74 },
  { week: "W4", avgScore: 72 },
  { week: "W5", avgScore: 77 },
  { week: "W6", avgScore: 80 },
  { week: "W7", avgScore: 78 },
  { week: "W8", avgScore: 83 },
];

export const facultyCourseLoad: ChartDataPoint[] = [
  { course: "CS101", students: 55, avgScore: 78 },
  { course: "CS201", students: 48, avgScore: 72 },
  { course: "CS301", students: 35, avgScore: 81 },
  { course: "CS401", students: 28, avgScore: 84 },
  { course: "CS450", students: 22, avgScore: 76 },
];

/* =========================================================================
 * STUDENT SECTIONS
 * ======================================================================= */

// ---- Student: Schedule / Timetable ----
export interface StudentTimetableDay {
  day: string;
  slots: { course: string; code: string; time: string; room: string; type: string }[];
}

export const studentTimetable: StudentTimetableDay[] = [
  { day: "Monday", slots: [ { course: "Machine Learning", code: "CS301", time: "09:00-10:30", room: "CS-301", type: "Lecture" }, { course: "Discrete Math", code: "MATH201", time: "11:00-12:30", room: "B-102", type: "Lecture" } ] },
  { day: "Tuesday", slots: [ { course: "Physics", code: "PHYS101", time: "09:00-10:30", room: "PH-201", type: "Lecture" }, { course: "Communication Skills", code: "ENG101", time: "14:00-15:30", room: "A-205", type: "Lecture" } ] },
  { day: "Wednesday", slots: [ { course: "Machine Learning", code: "CS301", time: "09:00-10:30", room: "CS-301", type: "Lecture" }, { course: "Islamic Studies", code: "HUM101", time: "11:00-12:30", room: "A-101", type: "Lecture" } ] },
  { day: "Thursday", slots: [ { course: "Physics", code: "PHYS101", time: "09:00-10:30", room: "PH-201", type: "Lecture" }, { course: "Discrete Math", code: "MATH201", time: "14:00-15:30", room: "B-102", type: "Lecture" } ] },
  { day: "Friday", slots: [ { course: "Communication Skills", code: "ENG101", time: "10:00-11:30", room: "A-205", type: "Lecture" }, { course: "Islamic Studies", code: "HUM101", time: "13:00-14:30", room: "A-101", type: "Lecture" } ] },
];

// ---- Student: Grades ----
export interface StudentGradeRow {
  id: string;
  course: string;
  code: string;
  credits: number;
  assignments: number;
  midterm: number;
  final: number;
  total: number;
  letter: string;
  gradePoints: number;
  status: "Graded" | "In Progress" | "Pending";
}

export const studentGradeList: StudentGradeRow[] = [
  { id: "sg1", course: "Machine Learning", code: "CS301", credits: 3, assignments: 88, midterm: 78, final: 82, total: 84.5, letter: "A-", gradePoints: 3.67, status: "Graded" },
  { id: "sg2", course: "Discrete Math", code: "MATH201", credits: 3, assignments: 82, midterm: 74, final: 78, total: 79.0, letter: "B+", gradePoints: 3.33, status: "Graded" },
  { id: "sg3", course: "Physics", code: "PHYS101", credits: 4, assignments: 85, midterm: 80, final: 84, total: 83.2, letter: "A-", gradePoints: 3.67, status: "Graded" },
  { id: "sg4", course: "Communication Skills", code: "ENG101", credits: 2, assignments: 90, midterm: 86, final: 88, total: 88.0, letter: "A", gradePoints: 4.0, status: "Graded" },
  { id: "sg5", course: "Islamic Studies", code: "HUM101", credits: 2, assignments: 92, midterm: 90, final: 91, total: 91.2, letter: "A", gradePoints: 4.0, status: "In Progress" },
];

// ---- Student: Progress ----
export interface ProgressRequirement {
  id: string;
  label: string;
  completed: number;
  required: number;
}

export const studentRequirements: ProgressRequirement[] = [
  { id: "r1", label: "Core Courses", completed: 18, required: 20 },
  { id: "r2", label: "Major Electives", completed: 9, required: 12 },
  { id: "r3", label: "General Education", completed: 12, required: 12 },
  { id: "r4", label: "Free Electives", completed: 5, required: 8 },
  { id: "r5", label: "Capstone Project", completed: 0, required: 1 },
];

export const studentProgressKPIs: KPIMetric[] = [
  {
    label: "Credits Completed",
    value: "96",
    change: "+15" as const,
    trend: "up" as const,
    formula: "Sum of credit hours for all passed courses on your transcript.",
    periodLabel: "vs Spring 2024",
    source: "Academic Transcript",
    target: "Target: 90+",
    status: "on_track",
  },
  {
    label: "Credits Required",
    value: "130",
    change: "0" as const,
    trend: "neutral" as const,
    formula: "Total credit hours required to graduate from BS Computer Science.",
    periodLabel: "Degree catalog",
    source: "Academic Council Registry",
    target: "Remaining: 34",
    status: "on_track",
  },
  {
    label: "Progress",
    value: "74%",
    change: "+4%" as const,
    trend: "up" as const,
    formula: "Credits Completed (96) divided by Credits Required (130) × 100%.",
    periodLabel: "vs Spring 2024",
    source: "Degree Audit System",
    target: "On pace for 2026",
    status: "on_track",
  },
  {
    label: "Semester",
    value: "5",
    change: "0" as const,
    trend: "neutral" as const,
    formula: "Current active semester out of 8 standard BS semesters.",
    periodLabel: "Fall 2024",
    source: "Registrar Enrollment DB",
    target: "Of 8 semesters",
    status: "on_track",
  },
];

// ---- Student: Resources ----
export interface StudentResource {
  id: string;
  title: string;
  course: string;
  type: "PDF" | "Video" | "Slide" | "Link" | "Dataset";
  size: string;
  uploadedBy: string;
  date: string;
}

export const studentResources: StudentResource[] = [
  { id: "res1", title: "Week 8 - Neural Networks Slides", course: "CS301", type: "Slide", size: "4.2 MB", uploadedBy: "Dr. Sarah Ahmed", date: "2024-11-28" },
  { id: "res2", title: "Lecture 15 - Gradient Descent", course: "CS301", type: "Video", size: "1.8 GB", uploadedBy: "Dr. Sarah Ahmed", date: "2024-11-25" },
  { id: "res3", title: "ML Assignment 4 Starter Code", course: "CS301", type: "Dataset", size: "860 KB", uploadedBy: "Dr. Sarah Ahmed", date: "2024-11-22" },
  { id: "res4", title: "Discrete Math Problem Set 8", course: "MATH201", type: "PDF", size: "320 KB", uploadedBy: "Prof. Imran Malik", date: "2024-11-20" },
  { id: "res5", title: "Physics Lab Manual (Unit 4)", course: "PHYS101", type: "PDF", size: "1.1 MB", uploadedBy: "Dr. Khalid Mahmood", date: "2024-11-18" },
  { id: "res6", title: "Communication Skills - Essay Guidelines", course: "ENG101", type: "PDF", size: "210 KB", uploadedBy: "Ms. Rabia Anwar", date: "2024-11-15" },
  { id: "res7", title: "Numpy Crash Course (Recorded)", course: "CS301", type: "Video", size: "1.2 GB", uploadedBy: "Dr. Sarah Ahmed", date: "2024-11-12" },
  { id: "res8", title: "Islamic Studies - Final Exam Outline", course: "HUM101", type: "PDF", size: "150 KB", uploadedBy: "Dr. Sana Javed", date: "2024-11-10" },
];

// ---- Student: Profile ----
export interface StudentProfileData {
  name: string;
  studentId: string;
  program: string;
  department: string;
  batch: number;
  semester: number;
  cgpa: number;
  creditsCompleted: number;
  creditsRequired: number;
  status: "Active";
  email: string;
  phone: string;
  address: string;
  advisor: string;
  enrollmentDate: string;
  expectedGraduation: string;
  courses: string[];
  achievements: string[];
}

export const studentProfile: StudentProfileData = {
  name: "Ali Khan",
  studentId: "CS-2022-001",
  program: "BS Computer Science",
  department: "Computer Science",
  batch: 2022,
  semester: 5,
  cgpa: 3.67,
  creditsCompleted: 96,
  creditsRequired: 130,
  status: "Active",
  email: "student001@riphah.edu.pk",
  phone: "+92-300-1234567",
  address: "House 12, Street 4, F-8/3, Islamabad",
  advisor: "Dr. Sarah Ahmed",
  enrollmentDate: "2022-09-01",
  expectedGraduation: "2026-06-15",
  courses: ["CS301", "MATH201", "PHYS101", "ENG101", "HUM101"],
  achievements: ["Dean's List Fall 2023", "Best Team Project - Software Engineering Expo 2024"],
};

/* =========================================================================
 * DEPARTMENT SECTIONS
 * ======================================================================= */

// ---- Department: Faculty ----
export interface DepartmentFacultyRow {
  id: string;
  name: string;
  employeeId: string;
  designation: string;
  specialization: string[];
  courses: string;
  office: string;
  officeHours: string;
  status: "active" | "on_leave" | "inactive";
}

export const departmentFacultyRows: DepartmentFacultyRow[] = [
  { id: "f1", name: "Dr. Sarah Ahmed", employeeId: "FAC-2018-001", designation: "Associate Professor", specialization: ["Machine Learning", "Data Science", "Computer Vision"], courses: "CS301, CS401, CS450", office: "CS-301", officeHours: "Mon & Wed 10:00-12:00", status: "active" },
  { id: "f2", name: "Dr. Imran Malik", employeeId: "FAC-2019-005", designation: "Assistant Professor", specialization: ["Software Engineering", "Agile Methods"], courses: "CS201, CS350", office: "CS-205", officeHours: "Tue & Thu 11:00-13:00", status: "active" },
  { id: "f3", name: "Dr. Hassan Raza", employeeId: "FAC-2015-002", designation: "Professor", specialization: ["Distributed Systems", "Cloud Computing"], courses: "CS301, CS510", office: "CS-401", officeHours: "Mon & Thu 14:00-16:00", status: "active" },
  { id: "f4", name: "Dr. Fatima Noor", employeeId: "FAC-2020-011", designation: "Lecturer", specialization: ["Human-Computer Interaction", "UX Design"], courses: "CS101, CS150", office: "CS-210", officeHours: "Wed 09:00-11:00", status: "on_leave" },
  { id: "f5", name: "Mr. Usman Sheikh", employeeId: "FAC-2021-014", designation: "Teaching Assistant", specialization: ["Web Development", "Databases"], courses: "CS201, CS220", office: "CS-115", officeHours: "Tue 13:00-15:00", status: "active" },
  { id: "f6", name: "Dr. Ayesha Siddiqui", employeeId: "FAC-2016-008", designation: "Associate Professor", specialization: ["Cyber Security", "Networks"], courses: "CS410, CS415", office: "CS-302", officeHours: "Mon & Fri 11:00-13:00", status: "active" },
  { id: "f7", name: "Dr. Khalid Mahmood", employeeId: "FAC-2014-003", designation: "Professor", specialization: ["Artificial Intelligence", "NLP"], courses: "CS450, CS520", office: "CS-402", officeHours: "Wed & Thu 10:00-12:00", status: "inactive" },
];

// ---- Department: Courses ----
export interface DepartmentCourseRow {
  id: string;
  code: string;
  name: string;
  credits: number;
  instructor: string;
  semester: number;
  enrolled: number;
  capacity: number;
  status: "active" | "archived" | "pending";
}

export const departmentCourseRows: DepartmentCourseRow[] = [
  { id: "CS101", code: "CS101", name: "Introduction to Programming", credits: 3, instructor: "Dr. Fatima Noor", semester: 1, enrolled: 55, capacity: 60, status: "active" },
  { id: "CS201", code: "CS201", name: "Data Structures & Algorithms", credits: 4, instructor: "Dr. Imran Malik", semester: 3, enrolled: 48, capacity: 50, status: "active" },
  { id: "CS301", code: "CS301", name: "Machine Learning", credits: 3, instructor: "Dr. Sarah Ahmed", semester: 5, enrolled: 35, capacity: 40, status: "active" },
  { id: "CS401", code: "CS401", name: "Artificial Intelligence", credits: 3, instructor: "Dr. Hassan Raza", semester: 5, enrolled: 28, capacity: 35, status: "active" },
  { id: "CS450", code: "CS450", name: "Deep Learning", credits: 3, instructor: "Dr. Sarah Ahmed", semester: 7, enrolled: 22, capacity: 30, status: "active" },
  { id: "CS350", code: "CS350", name: "Software Engineering", credits: 3, instructor: "Dr. Imran Malik", semester: 5, enrolled: 31, capacity: 40, status: "pending" },
  { id: "CS150", code: "CS150", name: "Web Development", credits: 3, instructor: "Mr. Usman Sheikh", semester: 3, enrolled: 0, capacity: 45, status: "archived" },
];

// ---- Department: Students ----
export interface DepartmentStudentRow {
  id: string;
  name: string;
  studentId: string;
  program: string;
  batch: number;
  semester: number;
  cgpa: number;
  status: "active" | "graduated" | "suspended" | "on_leave";
}

export const departmentStudentRows: DepartmentStudentRow[] = [
  { id: "s1", name: "Ali Khan", studentId: "CS-2022-001", program: "BS Computer Science", batch: 2022, semester: 5, cgpa: 3.67, status: "active" },
  { id: "s2", name: "Sara Ahmed", studentId: "CS-2022-045", program: "BS Computer Science", batch: 2022, semester: 5, cgpa: 3.42, status: "active" },
  { id: "s3", name: "Hassan Ali", studentId: "CS-2023-012", program: "BS Computer Science", batch: 2023, semester: 3, cgpa: 3.18, status: "active" },
  { id: "s4", name: "Fatima Zahra", studentId: "CS-2022-078", program: "BS Software Engineering", batch: 2022, semester: 5, cgpa: 3.55, status: "active" },
  { id: "s5", name: "Usman Tariq", studentId: "CS-2023-031", program: "BS Computer Science", batch: 2023, semester: 3, cgpa: 2.89, status: "suspended" },
  { id: "s6", name: "Ayesha Noor", studentId: "CS-2022-090", program: "BS Data Science", batch: 2022, semester: 5, cgpa: 3.74, status: "active" },
  { id: "s7", name: "Bilal Ahmed", studentId: "CS-2023-056", program: "BS Computer Science", batch: 2023, semester: 3, cgpa: 3.02, status: "active" },
  { id: "s8", name: "Mariam Saeed", studentId: "CS-2022-102", program: "BS Software Engineering", batch: 2022, semester: 5, cgpa: 3.61, status: "active" },
  { id: "s9", name: "Hamza Sheikh", studentId: "CS-2023-067", program: "BS Computer Science", batch: 2023, semester: 3, cgpa: 2.54, status: "on_leave" },
  { id: "s10", name: "Zainab Riaz", studentId: "CS-2022-110", program: "BS Computer Science", batch: 2022, semester: 5, cgpa: 3.81, status: "active" },
];

// ---- Department: Budget ----
export interface DepartmentBudgetCategory {
  id: string;
  category: string;
  allocated: number; // PKR millions
  spent: number;
}

export const departmentBudgetCategories: DepartmentBudgetCategory[] = [
  { id: "b1", category: "Faculty Salaries", allocated: 22, spent: 17.5 },
  { id: "b2", category: "Research & Labs", allocated: 10, spent: 7.2 },
  { id: "b3", category: "Equipment", allocated: 6, spent: 4.8 },
  { id: "b4", category: "Student Activities", allocated: 3, spent: 2.1 },
  { id: "b5", category: "Travel & Conferences", allocated: 2.5, spent: 1.6 },
  { id: "b6", category: "Operations", allocated: 1.5, spent: 1.1 },
];

/* =========================================================================
 * ANALYTICS SECTIONS
 * ======================================================================= */

// ---- Analytics: Enrollment ----
export const enrollmentKPIs: KPIMetric[] = [
  { label: "Total Enrollment", value: "12,847", change: "+3.2%" as const, trend: "up" as const },
  { label: "New Admissions", value: "3,420", change: "+5.4%" as const, trend: "up" as const },
  { label: "Graduate Enrollment", value: "3,200", change: "+2.1%" as const, trend: "up" as const },
  { label: "Intl. Students", value: "412", change: "+1.8%" as const, trend: "up" as const },
];

export const enrollmentByLevel: ChartDataPoint[] = [
  { level: "BS", students: 6400, applicants: 8200 },
  { level: "MS", students: 2100, applicants: 3100 },
  { level: "PhD", students: 547, applicants: 900 },
  { level: "Diploma", students: 1400, applicants: 1800 },
  { level: "Certificate", students: 2400, applicants: 3000 },
];

export const enrollmentByCampus: ChartDataPoint[] = [
  { campus: "Islamabad", students: 5200, capacity: 6000 },
  { campus: "Lahore", students: 3800, capacity: 4500 },
  { campus: "Faisalabad", students: 2100, capacity: 2500 },
  { campus: "Rawalpindi", students: 1800, capacity: 2200 },
  { campus: "Karachi", students: 947, capacity: 1200 },
];

// ---- Analytics: Academic Performance ----
export const performanceKPIs: KPIMetric[] = [
  { label: "Graduation Rate", value: "87.4%", change: "+1.2%" as const, trend: "up" as const },
  { label: "Retention Rate", value: "92.1%", change: "+0.8%" as const, trend: "up" as const },
  { label: "Average CGPA", value: "3.42", change: "+0.05" as const, trend: "up" as const },
  { label: "Pass Rate", value: "91.8%", change: "+0.6%" as const, trend: "up" as const },
];

export const gpaDistribution: ChartDataPoint[] = [
  { range: "3.7-4.0", students: 2140 },
  { range: "3.0-3.69", students: 4380 },
  { range: "2.0-2.99", students: 4210 },
  { range: "1.0-1.99", students: 1350 },
  { range: "<1.0", students: 767 },
];

export const gradePointTrend: ChartDataPoint[] = [
  { term: "Fall 2022", cgpa: 3.28, passRate: 88.2 },
  { term: "Spring 2023", cgpa: 3.33, passRate: 89.6 },
  { term: "Fall 2023", cgpa: 3.38, passRate: 90.4 },
  { term: "Spring 2024", cgpa: 3.42, passRate: 91.8 },
];

// ---- Analytics: Faculty ----
export const facultyAnalyticsKPIs2: KPIMetric[] = [
  { label: "Total Faculty", value: "892", change: "+1.8%" as const, trend: "up" as const },
  { label: "Student-Faculty Ratio", value: "1:14", change: "0%" as const, trend: "neutral" as const },
  { label: "PhD Holders", value: "62%", change: "+2%" as const, trend: "up" as const },
  { label: "Avg Courses / Faculty", value: "3.4", change: "+0.2" as const, trend: "up" as const },
];

export const facultyByDesignation: ChartDataPoint[] = [
  { designation: "Professor", count: 112 },
  { designation: "Assoc. Prof", count: 198 },
  { designation: "Asst. Prof", count: 264 },
  { designation: "Lecturer", count: 242 },
  { designation: "TA", count: 76 },
];

export const facultyPublicationTrend: ChartDataPoint[] = [
  { year: "2020", publications: 320, citations: 4800 },
  { year: "2021", publications: 385, citations: 6100 },
  { year: "2022", publications: 460, citations: 7800 },
  { year: "2023", publications: 540, citations: 9400 },
  { year: "2024", publications: 610, citations: 11200 },
];

// ---- Analytics: Financial ----
export const financialKPIs: KPIMetric[] = [
  { label: "Annual Revenue", value: "PKR 880M", change: "+8.4%" as const, trend: "up" as const },
  { label: "Annual Expenditure", value: "PKR 745M", change: "+6.1%" as const, trend: "up" as const },
  { label: "Net Surplus", value: "PKR 135M", change: "+12%" as const, trend: "up" as const },
  { label: "Endowment", value: "PKR 1.2B", change: "+4.2%" as const, trend: "up" as const },
];

export const revenueBreakdown: ChartDataPoint[] = [
  { category: "Tuition & Fees", amount: 450 },
  { category: "Grants", amount: 180 },
  { category: "Research", amount: 120 },
  { category: "Endowment", amount: 80 },
  { category: "Other", amount: 50 },
];

export const expenditureBreakdown: ChartDataPoint[] = [
  { category: "Salaries", amount: 310 },
  { category: "Facilities", amount: 150 },
  { category: "Research", amount: 120 },
  { category: "Scholarships", amount: 85 },
  { category: "Operations", amount: 80 },
];

export const budgetTrend: ChartDataPoint[] = [
  { year: "2020", revenue: 620, expenditure: 560 },
  { year: "2021", revenue: 680, expenditure: 605 },
  { year: "2022", revenue: 740, expenditure: 660 },
  { year: "2023", revenue: 815, expenditure: 702 },
  { year: "2024", revenue: 880, expenditure: 745 },
];

// ---- Analytics: Reports ----
export interface ReportRow {
  id: string;
  name: string;
  category: string;
  period: string;
  generatedBy: string;
  date: string;
  size: string;
  format: "PDF" | "XLSX" | "CSV";
  status: "ready" | "generating" | "scheduled";
}

export const reportList: ReportRow[] = [
  { id: "r1", name: "Fall 2024 Enrollment Report", category: "Enrollment", period: "Fall 2024", generatedBy: "Dr. Ali (Admin)", date: "2024-11-30", size: "2.4 MB", format: "PDF", status: "ready" },
  { id: "r2", name: "Academic Performance by Dept", category: "Performance", period: "2023-2024", generatedBy: "Analytics System", date: "2024-11-25", size: "1.8 MB", format: "XLSX", status: "ready" },
  { id: "r3", name: "Faculty Workload Summary", category: "Faculty", period: "Fall 2024", generatedBy: "Dr. Hassan Raza", date: "2024-11-22", size: "980 KB", format: "PDF", status: "ready" },
  { id: "r4", name: "Financial Statement Q3", category: "Financial", period: "Q3 2024", generatedBy: "Finance Office", date: "2024-11-18", size: "1.2 MB", format: "XLSX", status: "ready" },
  { id: "r5", name: "Campus Utilization Report", category: "Enrollment", period: "2024-2025", generatedBy: "Analytics System", date: "2024-11-15", size: "760 KB", format: "CSV", status: "generating" },
  { id: "r6", name: "Graduation Rate Analysis", category: "Performance", period: "2024", generatedBy: "Dr. Ali (Admin)", date: "2024-11-12", size: "1.1 MB", format: "PDF", status: "ready" },
  { id: "r7", name: "Q4 Budget Forecast", category: "Financial", period: "Q4 2024", generatedBy: "Finance Office", date: "2024-12-05", size: "—", format: "PDF", status: "scheduled" },
];
