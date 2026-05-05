// Shared TypeScript interfaces for all LMS actors and data models

export type UserRole = 'superadmin' | 'admin' | 'teacher' | 'student'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  schoolId?: string
  createdAt: Date
}

export interface School {
  id: string
  name: string
  logo?: string
  status: 'active' | 'inactive' | 'suspended'
  createdAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  teacherId: string
  schoolId: string
  gradeLevel: number // 0 = Kinder, 1–6 = Grade 1–6
  status: 'active' | 'archived' | 'draft'
  createdAt: Date
}

export interface Enrollment {
  id: string
  studentId: string
  courseId: string
  enrolledAt: Date
  progress: number // 0–100
}

export interface Assessment {
  id: string
  courseId: string
  title: string
  type: 'quiz' | 'assignment' | 'exam'
  dueDate: Date
  points: number
}

export interface Grade {
  id: string
  studentId: string
  assessmentId: string
  score: number
  feedback?: string
  gradedAt: Date
}

export interface Notification {
  id: string
  userId: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  read: boolean
  createdAt: Date
}

export interface ExtracurricularActivity {
  id: string
  category: string
  title: string
  description: string
  gradeLevel: number // 0 = Kinder, 1–6 = Grade 1–6
  fileUrl?: string
}
