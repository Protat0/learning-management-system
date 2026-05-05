// Teacher dashboard: overview of active courses, pending submissions, upcoming due dates, and recent activity

import StatCard from '@/components/modules/StatCard'

const stats = [
  { title: 'My Courses', value: 4, description: 'Currently active', colorClass: 'bg-blue-500' },
  { title: 'Pending Submissions', value: 23, description: 'Awaiting grading', colorClass: 'bg-yellow-500' },
  { title: 'Upcoming Due Dates', value: 8, description: 'Next 7 days', colorClass: 'bg-orange-500' },
  { title: 'Recent Activity', value: 15, description: 'Actions this week', colorClass: 'bg-green-500' },
]

const upcomingDueDates = [
  { title: 'Math Quiz – Chapter 3', course: 'Mathematics', dueDate: 'May 7, 2026', type: 'quiz' },
  { title: 'Science Lab Report', course: 'Science', dueDate: 'May 9, 2026', type: 'assignment' },
  { title: 'Filipino Essay Writing', course: 'Filipino', dueDate: 'May 12, 2026', type: 'assignment' },
]

const typeBadgeClasses: Record<string, string> = {
  quiz: 'bg-blue-100 text-blue-700',
  assignment: 'bg-green-100 text-green-700',
  exam: 'bg-red-100 text-red-700',
}

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your courses, grade submissions, and track student progress.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">Upcoming Due Dates</h3>
          <ul className="mt-4 space-y-4">
            {upcomingDueDates.map((item) => (
              <li key={item.title} className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.course} · Due {item.dueDate}</p>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium ${typeBadgeClasses[item.type]}`}
                >
                  {item.type}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">Recent Activity</h3>
          <p className="mt-4 text-sm text-gray-400 italic">No recent activity to display.</p>
        </div>
      </div>
    </div>
  )
}
