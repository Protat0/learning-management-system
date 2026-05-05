// Student deadlines — upcoming tasks grouped by urgency: Today, This Week, Coming Up

interface DeadlineItem {
  id: string
  subject: string
  task: string
  type: 'quiz' | 'assignment' | 'exam'
  dueDate: string
  dueLabel: string
  emoji: string
}

const todayItems: DeadlineItem[] = [
  {
    id: '1',
    subject: 'Math',
    task: 'Practice Worksheet',
    type: 'assignment',
    dueDate: 'Today, May 5',
    dueLabel: 'TODAY',
    emoji: '🔢',
  },
]

const thisWeekItems: DeadlineItem[] = [
  {
    id: '2',
    subject: 'Math',
    task: 'Chapter 3 Quiz',
    type: 'quiz',
    dueDate: 'May 7',
    dueLabel: 'In 2 days',
    emoji: '🔢',
  },
  {
    id: '3',
    subject: 'Science',
    task: 'Lab Report',
    type: 'assignment',
    dueDate: 'May 9',
    dueLabel: 'In 4 days',
    emoji: '🔬',
  },
]

const laterItems: DeadlineItem[] = [
  {
    id: '4',
    subject: 'Filipino',
    task: 'Essay Writing',
    type: 'assignment',
    dueDate: 'May 12',
    dueLabel: 'In 1 week',
    emoji: '✏️',
  },
  {
    id: '5',
    subject: 'English',
    task: 'Book Report',
    type: 'assignment',
    dueDate: 'May 15',
    dueLabel: 'In 10 days',
    emoji: '📖',
  },
  {
    id: '6',
    subject: 'Science',
    task: 'Unit 2 Exam',
    type: 'exam',
    dueDate: 'May 20',
    dueLabel: 'In 2 weeks',
    emoji: '🔬',
  },
]

const TYPE_BADGE: Record<string, string> = {
  quiz: 'bg-blue-100 text-blue-700',
  assignment: 'bg-green-100 text-green-700',
  exam: 'bg-red-100 text-red-700',
}

const TYPE_EMOJI: Record<string, string> = {
  quiz: '📝',
  assignment: '📋',
  exam: '📄',
}

function DeadlineCard({
  item,
  urgencyBg,
  urgencyBorder,
  labelClass,
}: {
  item: DeadlineItem
  urgencyBg: string
  urgencyBorder: string
  labelClass: string
}) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-4 ${urgencyBg} ${urgencyBorder}`}
    >
      <span className="text-3xl leading-none">{item.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="truncate font-black text-gray-900">{item.task}</p>
        <p className="text-sm text-gray-600">{item.subject}</p>
      </div>
      <div className="shrink-0 text-right space-y-1">
        <span className={`block rounded-full px-2.5 py-0.5 text-xs font-bold ${labelClass}`}>
          {item.dueLabel}
        </span>
        <span className={`block rounded-full px-2 py-0.5 text-xs font-medium ${TYPE_BADGE[item.type]}`}>
          {TYPE_EMOJI[item.type]} {item.type}
        </span>
      </div>
    </div>
  )
}

export default function StudentDeadlines() {
  const totalCount = todayItems.length + thisWeekItems.length + laterItems.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-red-400 to-orange-500 p-6 text-white shadow-lg">
        <h2 className="text-2xl font-black">What&apos;s Due? 📅</h2>
        <p className="mt-1 text-white/80">
          You have <span className="font-black text-white">{totalCount}</span> things coming up!
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{todayItems.length}</p>
            <p className="text-xs text-white/80">Today</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{thisWeekItems.length}</p>
            <p className="text-xs text-white/80">This Week</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{laterItems.length}</p>
            <p className="text-xs text-white/80">Later</p>
          </div>
        </div>
      </div>

      {/* Today */}
      {todayItems.length > 0 && (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h3 className="text-base font-bold text-red-600">Today 🔴</h3>
          </div>
          <div className="space-y-3">
            {todayItems.map((item) => (
              <DeadlineCard
                key={item.id}
                item={item}
                urgencyBg="bg-red-50"
                urgencyBorder="border-red-200"
                labelClass="bg-red-500 text-white"
              />
            ))}
          </div>
        </div>
      )}

      {/* This Week */}
      {thisWeekItems.length > 0 && (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-orange-400" />
            <h3 className="text-base font-bold text-orange-600">This Week 🟡</h3>
          </div>
          <div className="space-y-3">
            {thisWeekItems.map((item) => (
              <DeadlineCard
                key={item.id}
                item={item}
                urgencyBg="bg-orange-50"
                urgencyBorder="border-orange-200"
                labelClass="bg-orange-400 text-white"
              />
            ))}
          </div>
        </div>
      )}

      {/* Coming Up */}
      {laterItems.length > 0 && (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <h3 className="text-base font-bold text-green-600">Coming Up 🟢</h3>
          </div>
          <div className="space-y-3">
            {laterItems.map((item) => (
              <DeadlineCard
                key={item.id}
                item={item}
                urgencyBg="bg-green-50"
                urgencyBorder="border-green-200"
                labelClass="bg-green-500 text-white"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
