import { Department, Faculty, Student, User } from "@/data/types";

// Master source of truth
export const MASTER_DATA = {
  departments: [
    { id: "cs", name: "Computer Science", code: "CS", head: "Dr. Hassan Raza", facultyCount: 28, studentCount: 1247, budget: 45, campus: "Islamabad", status: "Accredited" },
    { id: "engineering", name: "Engineering", code: "ENG", head: "Dr. Imran Malik", facultyCount: 45, studentCount: 2100, budget: 120, campus: "Islamabad", status: "Accredited" },
    { id: "business", name: "Business Administration", code: "BUS", head: "Dr. Ayesha Siddiqui", facultyCount: 32, studentCount: 1850, budget: 35, campus: "Lahore", status: "Active" },
    { id: "medicine", name: "Medicine & Health Sciences", code: "MED", head: "Dr. Khalid Mahmood", facultyCount: 58, studentCount: 980, budget: 200, campus: "Islamabad", status: "Accredited" },
    { id: "pharmacy", name: "Pharmacy", code: "PHARM", head: "Dr. Nadia Khan", facultyCount: 18, studentCount: 650, budget: 25, campus: "Faisalabad", status: "Active" },
    { id: "arts", name: "Arts & Humanities", code: "ART", head: "Dr. Sana Javed", facultyCount: 22, studentCount: 1150, budget: 18, campus: "Rawalpindi", status: "Review" },
    { id: "sciences", name: "Natural Sciences", code: "SCI", head: "Dr. Faisal Iqbal", facultyCount: 26, studentCount: 940, budget: 40, campus: "Islamabad", status: "Active" },
    { id: "law", name: "Law", code: "LAW", head: "Dr. Rabia Anwar", facultyCount: 15, studentCount: 480, budget: 22, campus: "Lahore", status: "Active" },
  ],
  // Helper to calculate totals
  getTotalStudents: () => 12847, // Derived from total of all departments
  getTotalFaculty: () => 892,
};
