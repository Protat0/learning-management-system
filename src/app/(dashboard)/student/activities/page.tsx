// Student extracurricular activities — colorful category cards for clubs, sports, arts, and more

import type { ExtracurricularActivity } from '@/types'

interface ActivityDisplay extends Omit<ExtracurricularActivity, 'id' | 'fileUrl'> {
  id: string
  emoji: string
  bgClass: string
  borderClass: string
  textClass: string
  badgeClass: string
  day: string
  time: string
  joined: boolean
}

const activities: ActivityDisplay[] = [
  {
    id: '1',
    category: 'Arts',
    title: 'Arts & Crafts',
    description: 'Draw, paint, and create!',
    gradeLevel: 4,
    emoji: '🎨',
    bgClass: 'bg-pink-50',
    borderClass: 'border-pink-200',
    textClass: 'text-pink-700',
    badgeClass: 'bg-pink-100 text-pink-700',
    day: 'Tuesday',
    time: '3:00 PM',
    joined: true,
  },
  {
    id: '2',
    category: 'Sports',
    title: 'Basketball',
    description: 'Dribble, pass, and shoot!',
    gradeLevel: 4,
    emoji: '🏀',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    textClass: 'text-orange-700',
    badgeClass: 'bg-orange-100 text-orange-700',
    day: 'Monday',
    time: '3:30 PM',
    joined: false,
  },
  {
    id: '3',
    category: 'Science',
    title: 'Science Club',
    description: 'Experiments and discoveries!',
    gradeLevel: 4,
    emoji: '🔭',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    textClass: 'text-blue-700',
    badgeClass: 'bg-blue-100 text-blue-700',
    day: 'Wednesday',
    time: '3:00 PM',
    joined: true,
  },
  {
    id: '4',
    category: 'Reading',
    title: 'Book Club',
    description: 'Stories, adventures, and fun!',
    gradeLevel: 4,
    emoji: '📚',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-200',
    textClass: 'text-violet-700',
    badgeClass: 'bg-violet-100 text-violet-700',
    day: 'Thursday',
    time: '3:00 PM',
    joined: false,
  },
  {
    id: '5',
    category: 'Music',
    title: 'School Band',
    description: 'Play music with friends!',
    gradeLevel: 4,
    emoji: '🎵',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    textClass: 'text-emerald-700',
    badgeClass: 'bg-emerald-100 text-emerald-700',
    day: 'Friday',
    time: '2:30 PM',
    joined: false,
  },
  {
    id: '6',
    category: 'Math',
    title: 'Math Wizards',
    description: 'Numbers, puzzles, and games!',
    gradeLevel: 4,
    emoji: '🧮',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    textClass: 'text-amber-700',
    badgeClass: 'bg-amber-100 text-amber-700',
    day: 'Tuesday',
    time: '3:30 PM',
    joined: true,
  },
  {
    id: '7',
    category: 'Sports',
    title: 'Badminton',
    description: 'Smash and rally!',
    gradeLevel: 4,
    emoji: '🏸',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-200',
    textClass: 'text-sky-700',
    badgeClass: 'bg-sky-100 text-sky-700',
    day: 'Friday',
    time: '3:00 PM',
    joined: false,
  },
  {
    id: '8',
    category: 'Performance',
    title: 'Drama Club',
    description: 'Act, sing, and perform!',
    gradeLevel: 4,
    emoji: '🎭',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-200',
    textClass: 'text-rose-700',
    badgeClass: 'bg-rose-100 text-rose-700',
    day: 'Wednesday',
    time: '3:30 PM',
    joined: false,
  },
]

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

      {/* Joined activities highlight */}
      {joinedCount > 0 && (
        <div>
          <h3 className="mb-3 text-base font-bold text-gray-700">I&apos;m In! ✅</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {activities
              .filter((a) => a.joined)
              .map((activity) => (
                <div
                  key={activity.id}
                  className={`rounded-3xl border-2 p-5 ${activity.bgClass} ${activity.borderClass}`}
                >
                  <span className="text-4xl leading-none">{activity.emoji}</span>
                  <h4 className={`mt-3 font-black ${activity.textClass}`}>{activity.title}</h4>
                  <p className="mt-0.5 text-sm text-gray-600">{activity.description}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    {activity.day} · {activity.time}
                  </p>
                  <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${activity.badgeClass}`}>
                    {activity.category}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* All activities */}
      <div>
        <h3 className="mb-3 text-base font-bold text-gray-700">All Activities 🌈</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activities
            .filter((a) => !a.joined)
            .map((activity) => (
              <div
                key={activity.id}
                className="rounded-3xl border-2 border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="text-4xl leading-none">{activity.emoji}</span>
                <h4 className="mt-3 font-black text-gray-900">{activity.title}</h4>
                <p className="mt-0.5 text-sm text-gray-500">{activity.description}</p>
                <p className="mt-2 text-xs text-gray-400">
                  {activity.day} · {activity.time}
                </p>
                <span
                  className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${activity.badgeClass}`}
                >
                  {activity.category}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
