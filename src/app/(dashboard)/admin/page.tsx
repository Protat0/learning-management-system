// Admin (Principal/School President) dashboard: school-level overview of students, teachers, courses, and announcements

import StatCard from '@/components/modules/StatCard'

const stats = [
  { title: 'Enrolled Students', value: 342, description: 'This school year', colorClass: 'bg-blue-500' },
  { title: 'Active Teachers', value: 28, description: 'Assigned to courses', colorClass: 'bg-green-500' },
  { title: 'Active Courses', value: 45, description: 'Across all grade levels', colorClass: 'bg-purple-500' },
  { title: 'Announcements', value: 7, description: '3 pending approval', colorClass: 'bg-orange-500' },
]

const recentEnrollments = [
  { name: 'Maria Santos', grade: 'Grade 4', course: 'Mathematics', date: 'May 4, 2026' },
  { name: 'Jose Reyes', grade: 'Grade 3', course: 'Science', date: 'May 3, 2026' },
  { name: 'Ana Garcia', grade: 'Grade 5', course: 'English', date: 'May 2, 2026' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">School Dashboard</h2>
        <p className="mt-1 text-sm text-gray-500">
          Overview of your school&apos;s students, staff, and academic activity.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">Recent Enrollments</h3>
          <ul className="mt-4 divide-y divide-gray-100">
            {recentEnrollments.map((e) => (
              <li key={e.name + e.course} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{e.name}</p>
                  <p className="text-xs text-gray-500">{e.grade} · {e.course}</p>
                </div>
                <span className="text-xs text-gray-400">{e.date}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">Latest Announcements</h3>
          <p className="mt-4 text-sm text-gray-400 italic">No announcements posted yet.</p>
        </div>
      </div>
    </div>
  )
}
