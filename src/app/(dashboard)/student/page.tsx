const activities = [
  {
    id: '1',
    title: 'Arts & Crafts',
    category: 'Arts',
    emoji: '🎨',
    bgClass: 'bg-pink-500',
    ringClass: 'ring-pink-300',
    day: 'Tuesday',
    time: '3:00 PM',
    joined: true,
  },
  {
    id: '2',
    title: 'Basketball',
    category: 'Sports',
    emoji: '🏀',
    bgClass: 'bg-orange-500',
    ringClass: 'ring-orange-300',
    day: 'Monday',
    time: '3:30 PM',
    joined: false,
  },
  {
    id: '3',
    title: 'Science Club',
    category: 'Science',
    emoji: '🔭',
    bgClass: 'bg-blue-500',
    ringClass: 'ring-blue-300',
    day: 'Wednesday',
    time: '3:00 PM',
    joined: true,
  },
  {
    id: '4',
    title: 'Book Club',
    category: 'Reading',
    emoji: '📚',
    bgClass: 'bg-violet-500',
    ringClass: 'ring-violet-300',
    day: 'Thursday',
    time: '3:00 PM',
    joined: false,
  },
  {
    id: '5',
    title: 'School Band',
    category: 'Music',
    emoji: '🎵',
    bgClass: 'bg-emerald-500',
    ringClass: 'ring-emerald-300',
    day: 'Friday',
    time: '2:30 PM',
    joined: false,
  },
  {
    id: '6',
    title: 'Math Wizards',
    category: 'Math',
    emoji: '🧮',
    bgClass: 'bg-amber-500',
    ringClass: 'ring-amber-300',
    day: 'Tuesday',
    time: '3:30 PM',
    joined: true,
  },
]

const announcements = [
  {
    id: '1',
    title: 'No classes on May 12',
    body: 'School holiday — Independence Day celebration. Classes resume May 13.',
    from: 'Principal Dela Rosa',
    date: 'May 5',
    tag: 'Holiday',
    tagClass: 'bg-red-100 text-red-600',
  },
  {
    id: '2',
    title: 'Field Trip Permission Slip',
    body: 'Please submit your signed permission slip by May 8 for the Science Museum trip.',
    from: 'Ms. Garcia',
    date: 'May 4',
    tag: 'Reminder',
    tagClass: 'bg-orange-100 text-orange-600',
  },
  {
    id: '3',
    title: 'School Fair this Friday!',
    body: 'Join us for food stalls, games, and performances at the Grade School grounds.',
    from: 'Student Council',
    date: 'May 3',
    tag: 'Event',
    tagClass: 'bg-violet-100 text-violet-600',
  },
]

const upcomingItems = [
  { subject: 'Math', task: 'Chapter 3 Quiz', due: 'May 7', emoji: '🔢', urgency: 'text-red-600 bg-red-50' },
  { subject: 'Science', task: 'Lab Report', due: 'May 9', emoji: '🔬', urgency: 'text-orange-600 bg-orange-50' },
]

const joinedCount = activities.filter((a) => a.joined).length

export default function StudentHome() {
  return (
    <div className="flex gap-6 items-start">
      {/* Main content column */}
      <div className="flex-1 min-w-0 space-y-6">
        {/* Welcome banner */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-500 to-violet-600 p-6 text-white shadow-lg">
          <p className="text-sm font-medium text-white/80">Good morning!</p>
          <h2 className="mt-0.5 text-2xl font-black">Hey, Juan! 👋</h2>
          <p className="mt-1 text-sm text-white/70">Grade 4 · S.Y. 2025–2026</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
              <p className="text-2xl font-black">{activities.length}</p>
              <p className="text-xs text-white/80">Activities</p>
            </div>
            <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
              <p className="text-2xl font-black">{joinedCount}</p>
              <p className="text-xs text-white/80">Joined</p>
            </div>
            <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
              <p className="text-2xl font-black">2</p>
              <p className="text-xs text-white/80">Due Soon</p>
            </div>
          </div>
        </div>

        {/* Activity cards */}
        <div>
          <h3 className="mb-3 text-base font-bold text-gray-700">My Activities 🎯</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {activities.filter((a) => a.joined).map((activity) => (
              <div
                key={activity.id}
                className={`rounded-3xl p-5 shadow-sm ring-2 ${activity.bgClass} ${activity.ringClass}`}
              >
                <span className="text-4xl leading-none">{activity.emoji}</span>
                <h4 className="mt-3 text-lg font-black text-white leading-tight">{activity.title}</h4>
                <p className="text-sm text-white/70">{activity.category}</p>
                <div className="mt-3 rounded-2xl bg-white/20 px-4 py-2">
                  <p className="text-base font-black text-white">{activity.day}</p>
                  <p className="text-sm font-semibold text-white/80">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notice board column — far right */}
      <div className="w-80 shrink-0">
        <h3 className="mb-3 text-base font-bold text-gray-700">Notice Board 📋</h3>
        <div className="space-y-3">
          {upcomingItems.map((item) => (
            <div key={item.task} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${item.urgency}`}>
                  Due {item.due}
                </span>
              </div>
              <p className="mt-1.5 font-black text-gray-900 text-sm">{item.task}</p>
              <p className="mt-0.5 text-xs text-gray-400">{item.emoji} {item.subject}</p>
            </div>
          ))}
          {announcements.map((item) => (
            <div key={item.id} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${item.tagClass}`}>
                {item.tag}
              </span>
              <p className="mt-1.5 font-black text-gray-900 text-sm">{item.title}</p>
              <p className="mt-1 text-sm text-gray-500">{item.body}</p>
              <p className="mt-2 text-xs text-gray-400">{item.from} · {item.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
