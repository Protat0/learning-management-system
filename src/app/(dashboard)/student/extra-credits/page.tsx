'use client'

import { useState } from 'react'

interface Task {
  id: string
  title: string
  description: string
  type: string
}

const TIERS = [
  {
    level: 0,
    name: 'Bronze',
    emoji: '🥉',
    points: 5,
    card: 'bg-amber-50 border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    heading: 'text-amber-700',
    pointsBadge: 'bg-amber-200 text-amber-800',
  },
  {
    level: 1,
    name: 'Silver',
    emoji: '🥈',
    points: 10,
    card: 'bg-slate-50 border-slate-200',
    badge: 'bg-slate-200 text-slate-600',
    heading: 'text-slate-600',
    pointsBadge: 'bg-slate-200 text-slate-700',
  },
  {
    level: 2,
    name: 'Gold',
    emoji: '🥇',
    points: 20,
    card: 'bg-yellow-50 border-yellow-300',
    badge: 'bg-yellow-200 text-yellow-800',
    heading: 'text-yellow-700',
    pointsBadge: 'bg-yellow-300 text-yellow-900',
  },
]

const subjects = [
  {
    id: 'math',
    label: 'Math',
    emoji: '🔢',
    activeTab: 'bg-blue-500 text-white shadow-sm',
    inactiveTab: 'text-blue-600 hover:bg-blue-50',
    tiers: [
      [
        { id: 'm1a', title: 'Practice Set A', description: 'Complete 10 extra problems from Chapter 3', type: 'Worksheet' },
        { id: 'm1b', title: 'Number Puzzle', description: 'Solve the weekly number grid', type: 'Puzzle' },
      ],
      [
        { id: 'm2a', title: 'Word Problems', description: 'Solve 5 real-life fraction word problems', type: 'Assignment' },
        { id: 'm2b', title: 'Math Flashcards', description: 'Create your own multiplication flashcard set', type: 'Project' },
      ],
      [
        { id: 'm3a', title: 'Math Storybook', description: 'Write a story where characters use math to solve a problem', type: 'Creative' },
        { id: 'm3b', title: 'Teach It Back', description: 'Record a 2-minute video explaining a math concept to a friend', type: 'Video' },
      ],
    ] as Task[][],
  },
  {
    id: 'science',
    label: 'Science',
    emoji: '🔬',
    activeTab: 'bg-emerald-500 text-white shadow-sm',
    inactiveTab: 'text-emerald-600 hover:bg-emerald-50',
    tiers: [
      [
        { id: 's1a', title: 'Science Glossary', description: 'Define 10 key science terms from Unit 2', type: 'Worksheet' },
        { id: 's1b', title: 'Nature Journal', description: 'Observe and draw 3 plants or insects near your home', type: 'Journal' },
      ],
      [
        { id: 's2a', title: 'Mini Experiment', description: 'Conduct a simple home experiment and write a short report', type: 'Lab' },
        { id: 's2b', title: 'Water Cycle Poster', description: 'Create an illustrated poster of the water cycle', type: 'Project' },
      ],
      [
        { id: 's3a', title: 'Invention Pitch', description: 'Design a simple invention that solves an everyday problem', type: 'Creative' },
        { id: 's3b', title: 'Science Fair Entry', description: 'Submit a project to the upcoming school science fair', type: 'Project' },
      ],
    ] as Task[][],
  },
  {
    id: 'english',
    label: 'English',
    emoji: '📖',
    activeTab: 'bg-violet-500 text-white shadow-sm',
    inactiveTab: 'text-violet-600 hover:bg-violet-50',
    tiers: [
      [
        { id: 'e1a', title: 'Vocabulary Builder', description: 'Use 10 new words from the lesson in original sentences', type: 'Worksheet' },
        { id: 'e1b', title: 'Book Summary', description: 'Write a 5-sentence summary of a book you recently read', type: 'Writing' },
      ],
      [
        { id: 'e2a', title: 'Short Story', description: 'Write a 1-page story with a clear beginning, middle, and end', type: 'Creative' },
        { id: 'e2b', title: 'Rhyming Poem', description: 'Write a poem about your favorite season with at least 3 stanzas', type: 'Creative' },
      ],
      [
        { id: 'e3a', title: 'Book Review', description: 'Write a full review of a chapter book including your personal opinion', type: 'Essay' },
        { id: 'e3b', title: 'Read Aloud', description: 'Record yourself reading a passage with clear expression and pacing', type: 'Video' },
      ],
    ] as Task[][],
  },
  {
    id: 'filipino',
    label: 'Filipino',
    emoji: '✏️',
    activeTab: 'bg-amber-500 text-white shadow-sm',
    inactiveTab: 'text-amber-600 hover:bg-amber-50',
    tiers: [
      [
        { id: 'f1a', title: 'Bokabularyo', description: 'Hanapin ang kahulugan ng 10 salitang Filipino at gamitin sa pangungusap', type: 'Worksheet' },
        { id: 'f1b', title: 'Kwentong-Buhay', description: 'Isulat ang isang mahalagang pangyayari sa iyong buhay', type: 'Writing' },
      ],
      [
        { id: 'f2a', title: 'Maikling Kwento', description: 'Sumulat ng maikling kwento gamit ang dialog at wastong bantas', type: 'Creative' },
        { id: 'f2b', title: 'Tula', description: 'Gumawa ng tula tungkol sa pamilya o kalikasan na may tatlong saknong', type: 'Creative' },
      ],
      [
        { id: 'f3a', title: 'Sanaysay', description: 'Sumulat ng sanaysay tungkol sa isang aral na natutunan sa buhay', type: 'Essay' },
        { id: 'f3b', title: 'Dula', description: 'Lumikha ng maikling dula na may mensahe para sa mga kabataan', type: 'Performance' },
      ],
    ] as Task[][],
  },
  {
    id: 'mapeh',
    label: 'MAPEH',
    emoji: '🎨',
    activeTab: 'bg-pink-500 text-white shadow-sm',
    inactiveTab: 'text-pink-600 hover:bg-pink-50',
    tiers: [
      [
        { id: 'ma1a', title: 'Art Sketch', description: 'Draw and color a scene from your neighborhood using any medium', type: 'Art' },
        { id: 'ma1b', title: 'PE Activity Log', description: 'Track your physical activities for one full week', type: 'Journal' },
      ],
      [
        { id: 'ma2a', title: 'Recyclable Craft', description: 'Create an artwork using only recycled or upcycled materials', type: 'Project' },
        { id: 'ma2b', title: 'Health Poster', description: 'Design a poster promoting healthy eating habits for kids', type: 'Project' },
      ],
      [
        { id: 'ma3a', title: 'Performance Piece', description: 'Prepare and perform a 1-minute song, dance, or short skit', type: 'Performance' },
        { id: 'ma3b', title: 'Art Portfolio', description: 'Create a mini portfolio of 3 artworks each with a short written reflection', type: 'Creative' },
      ],
    ] as Task[][],
  },
  {
    id: 'ap',
    label: 'Araling Panlipunan',
    emoji: '🌍',
    activeTab: 'bg-orange-500 text-white shadow-sm',
    inactiveTab: 'text-orange-600 hover:bg-orange-50',
    tiers: [
      [
        { id: 'ap1a', title: 'Philippine Map', description: 'Label the 3 major island groups and 5 major cities on a blank map', type: 'Worksheet' },
        { id: 'ap1b', title: 'Local Hero', description: 'Write 5 facts about a hero or leader from your region', type: 'Research' },
      ],
      [
        { id: 'ap2a', title: 'Community Interview', description: 'Interview a family member about a local tradition or practice', type: 'Interview' },
        { id: 'ap2b', title: 'Heritage Poster', description: 'Create an illustrated poster about a Filipino cultural tradition', type: 'Project' },
      ],
      [
        { id: 'ap3a', title: 'History Timeline', description: 'Create a visual timeline of 8 key events in Philippine history', type: 'Creative' },
        { id: 'ap3b', title: 'Community Report', description: 'Write a short report on a community problem and propose a solution', type: 'Essay' },
      ],
    ] as Task[][],
  },
]

export default function ExtraCredits() {
  const [selectedId, setSelectedId] = useState(subjects[0].id)
  const [optedIn, setOptedIn] = useState<Set<string>>(new Set())

  const subject = subjects.find((s) => s.id === selectedId)!
  const isOptedIn = optedIn.has(selectedId)

  function toggleOptIn() {
    setOptedIn((prev) => {
      const next = new Set(prev)
      if (next.has(selectedId)) next.delete(selectedId)
      else next.add(selectedId)
      return next
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-violet-500 to-purple-600 p-6 text-white shadow-lg">
        <h2 className="text-2xl font-black">Extra Credits ✨</h2>
        <p className="mt-1 text-white/80">Optional challenges to boost your grade — do as much or as little as you like!</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{subjects.length}</p>
            <p className="text-xs text-white/80">Subjects</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{TIERS.length}</p>
            <p className="text-xs text-white/80">Tiers Each</p>
          </div>
          <div className="rounded-2xl bg-white/20 px-4 py-2 text-center">
            <p className="text-2xl font-black">{optedIn.size}</p>
            <p className="text-xs text-white/80">Enrolled</p>
          </div>
        </div>
      </div>

      {/* Subject tabs */}
      <div className="flex gap-2 flex-wrap">
        {subjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedId(s.id)}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-sm font-bold transition-colors ${
              selectedId === s.id ? s.activeTab : s.inactiveTab
            }`}
          >
            <span>{s.emoji}</span>
            <span>{s.label}</span>
            {optedIn.has(s.id) && <span className="ml-0.5 text-xs">✓</span>}
          </button>
        ))}
      </div>

      {/* Opt-in banner */}
      {isOptedIn ? (
        <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <div>
              <p className="font-black text-emerald-800">You&apos;re enrolled in {subject.label} Extra Credits!</p>
              <p className="text-sm text-emerald-600">Complete tasks from any tier below to earn bonus points.</p>
            </div>
          </div>
          <button
            onClick={toggleOptIn}
            className="rounded-xl border border-emerald-300 px-4 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
          >
            Leave
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="font-black text-violet-800">Extra credit is optional!</p>
              <p className="text-sm text-violet-600">Opt in to {subject.label} and earn up to 35 bonus points.</p>
            </div>
          </div>
          <button
            onClick={toggleOptIn}
            className="rounded-xl bg-violet-500 px-5 py-2 text-sm font-black text-white shadow-sm hover:bg-violet-600 transition-colors"
          >
            Opt In!
          </button>
        </div>
      )}

      {/* Tier cards */}
      <div className="grid grid-cols-3 gap-5">
        {TIERS.map((tier, i) => (
          <div
            key={tier.name}
            className={`rounded-3xl border-2 p-5 ${tier.card} ${!isOptedIn ? 'opacity-50' : ''} transition-opacity`}
          >
            {/* Tier header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-3xl leading-none">{tier.emoji}</span>
                <span className={`text-lg font-black ${tier.heading}`}>{tier.name}</span>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-black ${tier.pointsBadge}`}>
                +{tier.points} pts
              </span>
            </div>

            {/* Tasks */}
            <div className="mt-4 space-y-3">
              {subject.tiers[i].map((task) => (
                <div key={task.id} className="rounded-2xl border border-white/80 bg-white/70 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-black text-gray-900 text-sm leading-tight">{task.title}</p>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${tier.badge}`}>
                      {task.type}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500 leading-snug">{task.description}</p>
                </div>
              ))}
            </div>

            {!isOptedIn && (
              <p className={`mt-4 text-center text-xs font-bold ${tier.heading} opacity-60`}>
                Opt in to unlock
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
