// Student home — My Courses: colorful subject cards with progress bars

const courses = [
  {
    id: '1',
    subject: 'Math',
    teacher: 'Mr. Santos',
    emoji: '🔢',
    bgClass: 'bg-blue-500',
    ringClass: 'ring-blue-300',
    progress: 75,
    progressClass: 'w-3/4',
  },
  {
    id: '2',
    subject: 'Science',
    teacher: 'Ms. Garcia',
    emoji: '🔬',
    bgClass: 'bg-emerald-500',
    ringClass: 'ring-emerald-300',
    progress: 50,
    progressClass: 'w-1/2',
  },
  {
    id: '3',
    subject: 'English',
    teacher: 'Mrs. Reyes',
    emoji: '📖',
    bgClass: 'bg-violet-500',
    ringClass: 'ring-violet-300',
    progress: 80,
    progressClass: 'w-4/5',
  },
  {
    id: '4',
    subject: 'Filipino',
    teacher: 'Mr. Cruz',
    emoji: '✏️',
    bgClass: 'bg-amber-500',
    ringClass: 'ring-amber-300',
    progress: 40,
    progressClass: 'w-2/5',
  },
  {
    id: '5',
    subject: 'MAPEH',
    teacher: 'Ms. Lim',
    emoji: '🎨',
    bgClass: 'bg-pink-500',
    ringClass: 'ring-pink-300',
    progress: 60,
    progressClass: 'w-3/5',
  },
  {
    id: '6',
    subject: 'Araling Panlipunan',
    teacher: 'Mr. Dela Cruz',
    emoji: '🌍',
    bgClass: 'bg-orange-500',
    ringClass: 'ring-orange-300',
    progress: 65,
    progressClass: 'w-2/3',
  },
]

const upcomingItems = [
  { subject: 'Math', task: 'Chapter 3 Quiz', due: 'May 7', emoji: '🔢', urgency: 'text-red-600 bg-red-50' },
  { subject: 'Science', task: 'Lab Report', due: 'May 9', emoji: '🔬', urgency: 'text-orange-600 bg-orange-50' },
]

export default function StudentHome() {
  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-500 to-violet-600 p-6 text-white shadow-lg">
        <p className="text-sm font-medium text-white/80">Good morning!</p>
        <h2 className="mt-0.5 text-2xl font-black">Hey, Juan! 👋</h2>
        <p className="mt-1 text-sm text-white/70">Grade 4 · S.Y. 2025–2026</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
            <p className="text-2xl font-black">6</p>
            <p className="text-xs text-white/80">Subjects</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
            <p className="text-2xl font-black">92%</p>
            <p className="text-xs text-white/80">Avg Grade</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-5 py-3 text-center">
            <p className="text-2xl font-black">2</p>
            <p className="text-xs text-white/80">Due Soon</p>
          </div>
        </div>
      </div>

      {/* Course cards */}
      <div>
        <h3 className="mb-3 text-base font-bold text-gray-700">My Subjects 📚</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`rounded-3xl p-5 shadow-sm ring-2 ${course.bgClass} ${course.ringClass}`}
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl leading-none">{course.emoji}</span>
                <span className="rounded-full bg-white/25 px-3 py-0.5 text-xs font-bold text-white">
                  {course.progress}%
                </span>
              </div>
              <h4 className="mt-3 text-lg font-black text-white leading-tight">{course.subject}</h4>
              <p className="text-sm text-white/70">{course.teacher}</p>
              <div className="mt-3 h-2.5 rounded-full bg-white/30">
                <div className={`h-2.5 rounded-full bg-white ${course.progressClass}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming section */}
      <div>
        <h3 className="mb-3 text-base font-bold text-gray-700">Coming Up ⏰</h3>
        <div className="space-y-3">
          {upcomingItems.map((item) => (
            <div
              key={item.task}
              className={`flex items-center gap-4 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <div className="flex-1">
                <p className="font-bold text-gray-900">{item.task}</p>
                <p className="text-sm text-gray-500">{item.subject}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.urgency}`}>
                Due {item.due}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
