'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { activities } from '@/lib/activities-data'

export default function ActivityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const activity = activities.find((a) => a.id === id)

  const [joined, setJoined] = useState(activity?.joined ?? false)

  if (!activity) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="text-6xl">😕</span>
        <p className="mt-4 text-xl font-black text-gray-700">Activity not found</p>
        <Link href="/student/activities" className="mt-4 text-sm font-bold text-violet-600 hover:underline">
          ← Back to Activities
        </Link>
      </div>
    )
  }

  const slotsLeft = activity.slots - activity.enrolled
  const enrolledPct = Math.round((activity.enrolled / activity.slots) * 100)

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link href="/student/activities" className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-gray-800 transition-colors">
        ← All Activities
      </Link>

      {/* Hero card */}
      <div className={`rounded-3xl ${activity.bgClass} p-8 text-white shadow-lg`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-6xl leading-none">{activity.emoji}</span>
            <h2 className="mt-4 text-3xl font-black leading-tight">{activity.title}</h2>
            <p className="mt-1 text-white/80">{activity.description}</p>
          </div>
          <span className="rounded-2xl bg-white/20 px-4 py-2 text-sm font-bold text-white shrink-0">
            {activity.category}
          </span>
        </div>

        {/* Quick stats */}
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/20 px-4 py-2.5 text-center">
            <p className="text-lg font-black">{activity.day}</p>
            <p className="text-xs text-white/70">Day</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2.5 text-center">
            <p className="text-lg font-black">{activity.time}</p>
            <p className="text-xs text-white/70">Time</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2.5 text-center">
            <p className="text-lg font-black">{activity.duration}</p>
            <p className="text-xs text-white/70">Duration</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2.5 text-center">
            <p className="text-lg font-black">Grade {activity.gradeLevel}</p>
            <p className="text-xs text-white/70">Level</p>
          </div>
        </div>
      </div>

      {/* Detail grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* About + Requirements */}
        <div className="lg:col-span-2 space-y-5">
          {/* About */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-black text-gray-800">About this Activity</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{activity.about}</p>
          </div>

          {/* Requirements */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-black text-gray-800">What to Bring 🎒</h3>
            <ul className="mt-3 space-y-2">
              {activity.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-sm text-gray-600">
                  <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${activity.bgClass}`} />
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-5">
          {/* Coordinator */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-black text-gray-800">Coordinator</h3>
            <div className="mt-3 flex items-center gap-3">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl ${activity.bgClass}`}>
                👤
              </div>
              <div>
                <p className="font-black text-gray-900">{activity.coordinator}</p>
                <p className="text-xs text-gray-500">{activity.coordinatorRole}</p>
              </div>
            </div>
          </div>

          {/* Venue */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-black text-gray-800">Location 📍</h3>
            <p className="mt-2 text-sm font-semibold text-gray-700">{activity.venue}</p>
          </div>

          {/* Slots */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-black text-gray-800">Slots</h3>
            <p className="mt-1 text-sm text-gray-500">
              <span className="font-black text-gray-900">{activity.enrolled}</span> / {activity.slots} enrolled
            </p>
            <div className="mt-3 h-2.5 rounded-full bg-gray-100">
              <div
                className={`h-2.5 rounded-full ${activity.bgClass} transition-all`}
                style={{ width: `${enrolledPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-gray-400">{slotsLeft} slot{slotsLeft !== 1 ? 's' : ''} remaining</p>
          </div>

          {/* Join / Leave button */}
          <button
            onClick={() => setJoined((v) => !v)}
            className={`w-full rounded-2xl py-4 text-base font-black shadow-sm transition-colors ${
              joined
                ? 'border-2 border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                : `${activity.bgClass} text-white hover:opacity-90`
            }`}
          >
            {joined ? 'Leave Activity' : 'Join Activity 🙌'}
          </button>
        </div>
      </div>
    </div>
  )
}
