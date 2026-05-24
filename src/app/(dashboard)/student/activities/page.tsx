import Link from 'next/link'
import { activities } from '@/lib/activities-data'

const joinedCount = activities.filter((a) => a.joined).length

export default function StudentActivities() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-violet-600 p-6 text-white shadow-lg">
        <h2 className="text-2xl font-black">My Activities 🎯</h2>
        <p className="mt-1 text-white/80">Fun things to do after class!</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
            <p className="text-2xl font-black">{activities.length}</p>
            <p className="text-xs text-white/80">Activities</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
            <p className="text-2xl font-black">{joinedCount}</p>
            <p className="text-xs text-white/80">Joined</p>
          </div>
        </div>
      </div>

      {/* Joined activities */}
      {joinedCount > 0 && (
        <div>
          <h3 className="mb-3 text-base font-bold text-gray-700">I&apos;m In! ✅</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {activities.filter((a) => a.joined).map((activity) => (
              <Link
                key={activity.id}
                href={`/student/activities/${activity.id}`}
                className={`rounded-3xl border-2 p-5 block transition-shadow hover:shadow-md ${activity.bgClass.replace('bg-', 'bg-').replace('500', '50')} ${activity.borderClass}`}
              >
                <span className="text-4xl leading-none">{activity.emoji}</span>
                <h4 className={`mt-3 font-black ${activity.textClass}`}>{activity.title}</h4>
                <p className="mt-0.5 text-sm text-gray-600">{activity.description}</p>
                <p className="mt-2 text-xs text-gray-500">
                  {activity.day} · {activity.time}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${activity.badgeClass}`}>
                    {activity.category}
                  </span>
                  <span className="text-xs font-semibold text-gray-400">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* All activities */}
      <div>
        <h3 className="mb-3 text-base font-bold text-gray-700">All Activities 🌈</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activities.filter((a) => !a.joined).map((activity) => (
            <Link
              key={activity.id}
              href={`/student/activities/${activity.id}`}
              className="rounded-3xl border-2 border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md block"
            >
              <span className="text-4xl leading-none">{activity.emoji}</span>
              <h4 className="mt-3 font-black text-gray-900">{activity.title}</h4>
              <p className="mt-0.5 text-sm text-gray-500">{activity.description}</p>
              <p className="mt-2 text-xs text-gray-400">
                {activity.day} · {activity.time}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${activity.badgeClass}`}>
                  {activity.category}
                </span>
                <span className="text-xs font-semibold text-gray-400">View details →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
