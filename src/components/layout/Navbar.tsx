'use client'
// Top navigation bar with hamburger toggle, user avatar, role badge, and logout button

import { usePathname, useRouter } from 'next/navigation'
import type { UserRole } from '@/types'
import Badge from '@/components/ui/Badge'

interface NavbarProps {
  onMenuClick: () => void
}

const MOCK_USERS: Record<UserRole, { name: string; email: string; initials: string }> = {
  superadmin: { name: 'System Admin', email: 'superadmin@lms.edu', initials: 'SA' },
  admin: { name: 'School Principal', email: 'principal@school.edu', initials: 'SP' },
  teacher: { name: 'Ms. Teacher', email: 'teacher@school.edu', initials: 'MT' },
  student: { name: 'Juan dela Cruz', email: 'student@school.edu', initials: 'JC' },
}

const ROLE_LABELS: Record<UserRole, string> = {
  superadmin: 'Super Admin',
  admin: 'School Admin',
  teacher: 'Teacher',
  student: 'Student',
}

const BADGE_VARIANTS: Record<UserRole, 'purple' | 'info' | 'success' | 'orange'> = {
  superadmin: 'purple',
  admin: 'info',
  teacher: 'success',
  student: 'orange',
}

const AVATAR_CLASSES: Record<UserRole, string> = {
  superadmin: 'bg-purple-100 text-purple-700',
  admin: 'bg-blue-100 text-blue-700',
  teacher: 'bg-green-100 text-green-700',
  student: 'bg-orange-100 text-orange-700',
}

function getRoleFromPath(pathname: string): UserRole | null {
  if (pathname.startsWith('/superadmin')) return 'superadmin'
  if (pathname.startsWith('/admin')) return 'admin'
  if (pathname.startsWith('/teacher')) return 'teacher'
  if (pathname.startsWith('/student')) return 'student'
  return null
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const role = getRoleFromPath(pathname)
  const user = role ? MOCK_USERS[role] : null

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          aria-label="Toggle sidebar"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="text-sm font-semibold text-gray-800">
          {role ? `${ROLE_LABELS[role]} Dashboard` : 'Dashboard'}
        </span>
      </div>

      {/* Right: role badge + user info + logout */}
      {user && role && (
        <div className="flex items-center gap-3">
          <Badge variant={BADGE_VARIANTS[role]}>{ROLE_LABELS[role]}</Badge>

          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_CLASSES[role]}`}
            >
              {user.initials}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium leading-tight text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>

          <button
            onClick={() => router.push('/')}
            className="rounded-md border border-gray-200 px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
          >
            Log out
          </button>
        </div>
      )}
    </header>
  )
}
