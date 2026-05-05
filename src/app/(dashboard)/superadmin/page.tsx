// Superadmin dashboard: platform-wide overview — schools, teachers, students, and system uptime

import StatCard from '@/components/modules/StatCard'

const stats = [
  { title: 'Total Schools', value: 12, description: '+2 this quarter', colorClass: 'bg-blue-500' },
  { title: 'Total Teachers', value: '247', description: 'Across all schools', colorClass: 'bg-green-500' },
  { title: 'Total Students', value: '3,842', description: 'Active enrollments', colorClass: 'bg-purple-500' },
  { title: 'System Uptime', value: '99.9%', description: 'Last 30 days', colorClass: 'bg-emerald-500' },
]

export default function SuperadminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Platform Overview</h2>
        <p className="mt-1 text-sm text-gray-500">
          Monitor all schools, users, and system health from a single view.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">Recent School Activity</h3>
          <p className="mt-4 text-sm text-gray-400 italic">No recent activity to display.</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">System Alerts</h3>
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <p className="text-sm text-green-700">All systems operational</p>
          </div>
        </div>
      </div>
    </div>
  )
}
