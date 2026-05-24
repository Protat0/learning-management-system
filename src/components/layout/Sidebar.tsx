'use client'
// Collapsible left sidebar with role-based navigation — student role gets a colorful gradient theme

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { UserRole } from '@/types'

interface SidebarProps {
  isOpen: boolean
}

interface NavItem {
  label: string
  href: string
  icon: string
}

const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  superadmin: [
    { label: 'Platform Overview', href: '/superadmin', icon: '◉' },
    { label: 'Schools', href: '/superadmin/schools', icon: '🏫' },
    { label: 'Teachers', href: '/superadmin/teachers', icon: '👨‍🏫' },
    { label: 'Students', href: '/superadmin/students', icon: '👩‍🎓' },
    { label: 'System Settings', href: '/superadmin/settings', icon: '⚙️' },
  ],
  admin: [
    { label: 'Dashboard', href: '/admin', icon: '◉' },
    { label: 'Students', href: '/admin/students', icon: '👩‍🎓' },
    { label: 'Teachers', href: '/admin/teachers', icon: '👨‍🏫' },
    { label: 'Courses', href: '/admin/courses', icon: '📚' },
    { label: 'Announcements', href: '/admin/announcements', icon: '📢' },
  ],
  teacher: [
    { label: 'My Courses', href: '/teacher', icon: '📚' },
    { label: 'Assessments', href: '/teacher/assessments', icon: '📝' },
    { label: 'Grades', href: '/teacher/grades', icon: '📊' },
    { label: 'Activity', href: '/teacher/activity', icon: '⚡' },
  ],
  student: [
    { label: 'My Courses', href: '/student', icon: '📚' },
    { label: 'My Grades', href: '/student/grades', icon: '⭐' },
    { label: 'Deadlines', href: '/student/deadlines', icon: '📅' },
    { label: 'Activities', href: '/student/activities', icon: '🎯' },
    { label: 'Extra Credits', href: '/student/extra-credits', icon: '✨' },
  ],
}

const ROLE_LABELS: Record<UserRole, string> = {
  superadmin: 'Super Admin',
  admin: 'School Admin',
  teacher: 'Teacher',
  student: 'Student',
}

// Background for the sidebar container
const SIDEBAR_BG: Record<UserRole, string> = {
  superadmin: 'bg-slate-900',
  admin: 'bg-slate-900',
  teacher: 'bg-slate-900',
  student: 'bg-gradient-to-b from-sky-500 via-blue-600 to-indigo-700',
}

// Role pill styling
const ROLE_PILL: Record<UserRole, string> = {
  superadmin: 'bg-purple-500 text-white',
  admin: 'bg-blue-500 text-white',
  teacher: 'bg-green-500 text-white',
  student: 'bg-white text-indigo-600 font-bold',
}

// Active nav link
const ACTIVE_LINK: Record<UserRole, string> = {
  superadmin: 'bg-slate-700 text-white',
  admin: 'bg-slate-700 text-white',
  teacher: 'bg-slate-700 text-white',
  student: 'bg-white/25 text-white',
}

// Inactive nav link
const INACTIVE_LINK: Record<UserRole, string> = {
  superadmin: 'text-slate-400 hover:bg-slate-800 hover:text-white',
  admin: 'text-slate-400 hover:bg-slate-800 hover:text-white',
  teacher: 'text-slate-400 hover:bg-slate-800 hover:text-white',
  student: 'text-white/70 hover:bg-white/15 hover:text-white',
}

const DIVIDER: Record<UserRole, string> = {
  superadmin: 'border-slate-700',
  admin: 'border-slate-700',
  teacher: 'border-slate-700',
  student: 'border-white/20',
}

const FOOTER_TEXT: Record<UserRole, string> = {
  superadmin: 'text-slate-500',
  admin: 'text-slate-500',
  teacher: 'text-slate-500',
  student: 'text-white/50',
}

const BRAND_TEXT: Record<UserRole, string> = {
  superadmin: 'text-white',
  admin: 'text-white',
  teacher: 'text-white',
  student: 'text-white',
}

function getRoleFromPath(pathname: string): UserRole | null {
  if (pathname.startsWith('/superadmin')) return 'superadmin'
  if (pathname.startsWith('/admin')) return 'admin'
  if (pathname.startsWith('/teacher')) return 'teacher'
  if (pathname.startsWith('/student')) return 'student'
  return null
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname()
  const role = getRoleFromPath(pathname)
  const navItems = role ? NAV_ITEMS[role] : []

  const bg = role ? SIDEBAR_BG[role] : 'bg-slate-900'
  const rolePill = role ? ROLE_PILL[role] : 'bg-gray-500 text-white'
  const activeLink = role ? ACTIVE_LINK[role] : 'bg-slate-700 text-white'
  const inactiveLink = role ? INACTIVE_LINK[role] : 'text-slate-400 hover:bg-slate-800 hover:text-white'
  const divider = role ? DIVIDER[role] : 'border-slate-700'
  const footerText = role ? FOOTER_TEXT[role] : 'text-slate-500'
  const brandText = role ? BRAND_TEXT[role] : 'text-white'

  return (
    <aside
      className={`flex flex-col transition-all duration-300 ease-in-out shrink-0 ${bg} ${
        isOpen ? 'w-64' : 'w-0 overflow-hidden'
      }`}
    >
      {/* Brand */}
      <div className={`flex h-16 items-center gap-3 border-b ${divider} px-5`}>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
          <span className="text-sm font-bold text-white">E</span>
        </div>
        <span className={`truncate text-sm font-semibold ${brandText}`}>EduPath LMS</span>
      </div>

      {/* Role badge */}
      {role && (
        <div className={`border-b ${divider} px-5 py-3`}>
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs ${rolePill}`}>
            {ROLE_LABELS[role]}
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-0.5 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive ? activeLink : inactiveLink
                  }`}
                >
                  <span className="text-base leading-none">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className={`border-t ${divider} px-5 py-4`}>
        <p className={`truncate text-xs ${footerText}`}>EduPath LMS v1.0 · Kinder–Grade 6</p>
      </div>
    </aside>
  )
}
