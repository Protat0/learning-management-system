'use client'

import { useState } from 'react'

interface DeadlineItem {
  id: string
  subject: string
  task: string
  type: 'quiz' | 'assignment' | 'exam'
  day: number
  emoji: string
  urgency: 'today' | 'week' | 'later'
}

const deadlines: DeadlineItem[] = [
  { id: '1', subject: 'Math', task: 'Practice Worksheet', type: 'assignment', day: 5, emoji: '🔢', urgency: 'today' },
  { id: '2', subject: 'Math', task: 'Chapter 3 Quiz', type: 'quiz', day: 7, emoji: '🔢', urgency: 'week' },
  { id: '3', subject: 'Science', task: 'Lab Report', type: 'assignment', day: 9, emoji: '🔬', urgency: 'week' },
  { id: '4', subject: 'Filipino', task: 'Essay Writing', type: 'assignment', day: 12, emoji: '✏️', urgency: 'later' },
  { id: '5', subject: 'English', task: 'Book Report', type: 'assignment', day: 15, emoji: '📖', urgency: 'later' },
  { id: '6', subject: 'Science', task: 'Unit 2 Exam', type: 'exam', day: 20, emoji: '🔬', urgency: 'later' },
]

const URGENCY_CHIP: Record<string, string> = {
  today: 'bg-red-500 text-white',
  week: 'bg-orange-400 text-white',
  later: 'bg-blue-500 text-white',
}

const URGENCY_CELL: Record<string, string> = {
  today: 'border-red-300 bg-red-50',
  week: 'border-orange-200 bg-orange-50',
  later: 'border-blue-200 bg-blue-50',
}

const URGENCY_NUM: Record<string, string> = {
  today: 'text-red-600',
  week: 'text-orange-600',
  later: 'text-blue-600',
}

// May 2025: 31 days, starts on Thursday (index 4, where 0 = Sunday)
const DAYS_IN_MONTH = 31
const FIRST_DAY = 4
const TODAY_DAY = 5
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const deadlineMap: Record<number, DeadlineItem[]> = {}
for (const d of deadlines) {
  if (!deadlineMap[d.day]) deadlineMap[d.day] = []
  deadlineMap[d.day].push(d)
}

// 42 cells for the month grid (6 weeks × 7 days)
const monthCells: (number | null)[] = Array(42).fill(null)
for (let i = 0; i < DAYS_IN_MONTH; i++) {
  monthCells[FIRST_DAY + i] = i + 1
}

// Current week containing today (May 5 = Monday → week is May 4–10)
const WEEK_DAYS = [4, 5, 6, 7, 8, 9, 10]

type View = 'month' | 'week'

function Legend() {
  return (
    <div className="flex gap-4">
      <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Today
      </span>
      <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-400" /> This Week
      </span>
      <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> Later
      </span>
    </div>
  )
}

function MonthView() {
  return (
    <>
      <div className="mb-2 grid grid-cols-7 text-center">
        {DAY_NAMES.map((name) => (
          <div key={name} className="py-1 text-xs font-bold uppercase tracking-wide text-gray-400">
            {name}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {monthCells.map((day, idx) => {
          const items = day ? deadlineMap[day] : undefined
          const isToday = day === TODAY_DAY
          const urgency = isToday ? 'today' : items?.[0]?.urgency

          return (
            <div
              key={idx}
              className={`min-h-20 rounded-2xl border p-2 ${
                !day
                  ? 'border-transparent'
                  : urgency
                  ? URGENCY_CELL[urgency]
                  : 'border-gray-100 bg-gray-50/40'
              }`}
            >
              {day && (
                <>
                  <p className={`text-right text-sm font-bold ${urgency ? URGENCY_NUM[urgency] : 'text-gray-300'}`}>
                    {day}
                  </p>
                  {items && (
                    <div className="mt-1 space-y-0.5">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className={`rounded-lg px-1.5 py-0.5 text-[10px] font-bold leading-tight ${URGENCY_CHIP[item.urgency]}`}
                        >
                          {item.emoji} {item.task}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

function WeekView() {
  return (
    <div className="grid grid-cols-7 gap-2">
      {WEEK_DAYS.map((day) => {
        const items = deadlineMap[day]
        const isToday = day === TODAY_DAY
        const urgency = isToday ? 'today' : items?.[0]?.urgency
        const dayOfWeek = DAY_NAMES[(FIRST_DAY + day - 1) % 7]

        return (
          <div
            key={day}
            className={`flex min-h-48 flex-col rounded-2xl border-2 p-3 ${
              urgency ? URGENCY_CELL[urgency] : 'border-gray-100 bg-gray-50/40'
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wide text-gray-400">{dayOfWeek}</p>
            <p className={`mt-0.5 text-2xl font-black ${urgency ? URGENCY_NUM[urgency] : 'text-gray-300'}`}>
              {day}
            </p>
            {items && (
              <div className="mt-3 flex flex-col gap-1.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl px-2 py-2 text-xs font-bold leading-tight ${URGENCY_CHIP[item.urgency]}`}
                  >
                    <span className="text-base leading-none">{item.emoji}</span>
                    <p className="mt-1">{item.task}</p>
                    <p className="mt-0.5 font-medium opacity-80">{item.subject}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function StudentDeadlines() {
  const [view, setView] = useState<View>('month')

  const todayCount = deadlines.filter((d) => d.urgency === 'today').length
  const weekCount = deadlines.filter((d) => d.urgency === 'week').length
  const laterCount = deadlines.filter((d) => d.urgency === 'later').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-red-400 to-orange-500 p-6 text-white shadow-lg">
        <h2 className="text-2xl font-black">What&apos;s Due? 📅</h2>
        <p className="mt-1 text-white/80">
          You have <span className="font-black text-white">{deadlines.length}</span> things coming up!
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{todayCount}</p>
            <p className="text-xs text-white/80">Today</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{weekCount}</p>
            <p className="text-xs text-white/80">This Week</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{laterCount}</p>
            <p className="text-xs text-white/80">Later</p>
          </div>
        </div>
      </div>

      {/* Calendar card */}
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        {/* Toolbar */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-gray-800">
              {view === 'month' ? 'May 2025' : 'May 4 – 10, 2025'}
            </h3>
            <Legend />
          </div>
          <div className="flex rounded-xl bg-gray-100 p-1 gap-1">
            <button
              onClick={() => setView('month')}
              className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-colors ${
                view === 'month' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setView('week')}
              className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-colors ${
                view === 'week' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Week
            </button>
          </div>
        </div>

        {view === 'month' ? <MonthView /> : <WeekView />}
      </div>
    </div>
  )
}
