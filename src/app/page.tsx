// Root landing page — dev navigation to each role's dashboard

import Link from 'next/link'

const roles = [
  {
    label: 'Super Admin',
    href: '/superadmin',
    colorClass: 'bg-purple-600 hover:bg-purple-700',
    description: 'Platform management & monitoring',
  },
  {
    label: 'School Admin',
    href: '/admin',
    colorClass: 'bg-blue-600 hover:bg-blue-700',
    description: 'School management & user control',
  },
  {
    label: 'Teacher',
    href: '/teacher',
    colorClass: 'bg-green-600 hover:bg-green-700',
    description: 'Course delivery, grading & assessments',
  },
  {
    label: 'Student',
    href: '/student',
    colorClass: 'bg-orange-500 hover:bg-orange-600',
    description: 'Courses, grades & extracurricular activities',
  },
]

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-sm">
        {/* Brand mark */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg">
            <span className="text-xl font-bold text-white">E</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">EduPath LMS</h1>
          <p className="mt-1 text-sm text-gray-500">Grade School Learning Management System</p>
          <p className="mt-3 inline-block rounded-full bg-yellow-100 px-3 py-0.5 text-xs font-medium text-yellow-700">
            Dev mode · Select a role to preview
          </p>
        </div>

        {/* Role buttons */}
        <div className="space-y-3">
          {roles.map((role) => (
            <Link
              key={role.href}
              href={role.href}
              className={`flex items-center justify-between rounded-xl px-5 py-4 text-white transition-colors ${role.colorClass}`}
            >
              <div>
                <p className="font-semibold">{role.label}</p>
                <p className="mt-0.5 text-sm opacity-80">{role.description}</p>
              </div>
              <svg
                className="h-4 w-4 shrink-0 opacity-70"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
