// Student grades — subject grade cards with color-coded performance levels

const subjects = [
  {
    id: '1',
    subject: 'Math',
    teacher: 'Mr. Santos',
    emoji: '🔢',
    score: 92,
    widthClass: 'w-11/12',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    barClass: 'bg-blue-500',
    textClass: 'text-blue-600',
    badgeClass: 'bg-blue-100 text-blue-700',
  },
  {
    id: '2',
    subject: 'Science',
    teacher: 'Ms. Garcia',
    emoji: '🔬',
    score: 95,
    widthClass: 'w-full',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    barClass: 'bg-emerald-500',
    textClass: 'text-emerald-600',
    badgeClass: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: '3',
    subject: 'English',
    teacher: 'Mrs. Reyes',
    emoji: '📖',
    score: 88,
    widthClass: 'w-5/6',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-200',
    barClass: 'bg-violet-500',
    textClass: 'text-violet-600',
    badgeClass: 'bg-violet-100 text-violet-700',
  },
  {
    id: '4',
    subject: 'Filipino',
    teacher: 'Mr. Cruz',
    emoji: '✏️',
    score: 90,
    widthClass: 'w-11/12',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    barClass: 'bg-amber-500',
    textClass: 'text-amber-600',
    badgeClass: 'bg-amber-100 text-amber-700',
  },
  {
    id: '5',
    subject: 'MAPEH',
    teacher: 'Ms. Lim',
    emoji: '🎨',
    score: 97,
    widthClass: 'w-full',
    bgClass: 'bg-pink-50',
    borderClass: 'border-pink-200',
    barClass: 'bg-pink-500',
    textClass: 'text-pink-600',
    badgeClass: 'bg-pink-100 text-pink-700',
  },
  {
    id: '6',
    subject: 'Aral. Panlipunan',
    teacher: 'Mr. Dela Cruz',
    emoji: '🌍',
    score: 85,
    widthClass: 'w-5/6',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    barClass: 'bg-orange-500',
    textClass: 'text-orange-600',
    badgeClass: 'bg-orange-100 text-orange-700',
  },
]

function gradeLabel(score: number): string {
  if (score >= 95) return '🌟 Awesome!'
  if (score >= 90) return '⭐ Excellent!'
  if (score >= 85) return '😊 Great!'
  if (score >= 80) return '👍 Good!'
  if (score >= 75) return '💪 Keep Going!'
  return '📚 Study More'
}

const recentScores = [
  { subject: 'Math', task: 'Chapter 2 Exam', score: 92, total: 100, emoji: '🔢' },
  { subject: 'English', task: 'Reading Quiz', score: 88, total: 100, emoji: '📖' },
  { subject: 'Science', task: 'Lab Report', score: 95, total: 100, emoji: '🔬' },
  { subject: 'Filipino', task: 'Spelling Test', score: 90, total: 100, emoji: '✏️' },
]

export default function StudentGrades() {
  const average = Math.round(subjects.reduce((sum, s) => sum + s.score, 0) / subjects.length)

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div className="rounded-3xl bg-gradient-to-r from-yellow-400 to-orange-500 p-6 text-white shadow-lg">
        <p className="text-sm font-medium text-white/80">1st Quarter · S.Y. 2025–2026</p>
        <h2 className="mt-1 text-2xl font-black">My Report Card 📝</h2>
        <div className="mt-4 flex items-end gap-2">
          <span className="text-6xl font-black leading-none">{average}</span>
          <div className="mb-1">
            <p className="text-lg font-bold text-white/90">/ 100</p>
            <p className="text-sm text-white/80">{gradeLabel(average)}</p>
          </div>
        </div>
      </div>

      {/* Subject grade cards */}
      <div>
        <h3 className="mb-3 text-base font-bold text-gray-700">Grades by Subject</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((sub) => (
            <div
              key={sub.id}
              className={`rounded-3xl border-2 p-5 ${sub.bgClass} ${sub.borderClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl leading-none">{sub.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-black text-gray-900">{sub.subject}</p>
                  <p className="truncate text-xs text-gray-500">{sub.teacher}</p>
                </div>
                <span className={`text-3xl font-black ${sub.textClass}`}>{sub.score}</span>
              </div>
              <div className={`mt-3 h-3 rounded-full ${sub.bgClass} bg-opacity-50`}>
                <div
                  className={`h-3 rounded-full ${sub.barClass} ${sub.widthClass}`}
                />
              </div>
              <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${sub.badgeClass}`}>
                {gradeLabel(sub.score)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent scores */}
      <div>
        <h3 className="mb-3 text-base font-bold text-gray-700">Recent Scores 🗂️</h3>
        <div className="overflow-hidden rounded-3xl border-2 border-gray-100 bg-white shadow-sm">
          <ul className="divide-y divide-gray-100">
            {recentScores.map((item) => (
              <li key={item.task} className="flex items-center gap-4 px-5 py-4">
                <span className="text-2xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="truncate font-bold text-gray-900">{item.task}</p>
                  <p className="text-xs text-gray-500">{item.subject}</p>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`text-lg font-black ${
                      item.score >= 90 ? 'text-emerald-600' : item.score >= 80 ? 'text-blue-600' : 'text-orange-500'
                    }`}
                  >
                    {item.score}
                  </span>
                  <span className="text-xs text-gray-400">/{item.total}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
