import React from 'react'

export default function SkillBadge({ skill, verificationCount, level }) {
  const levelColors = {
    beginner: 'from-green-500 to-blue-500',
    intermediate: 'from-purple-500 to-pink-500',
    advanced: 'from-orange-500 to-red-500'
  }

  return (
    <div className={`card bg-gradient-to-br ${levelColors[level] || levelColors.beginner} p-0 overflow-hidden`}>
      <div className="bg-slate-800 p-4">
        <h3 className="text-white font-bold text-lg">{skill}</h3>
        <p className="text-gray-400 text-sm capitalize">{level} Level</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-indigo-400 text-sm">{verificationCount} verifications</span>
          <div className="flex space-x-1">
            {[...Array(Math.min(5, verificationCount))].map((_, i) => (
              <span key={i} className="text-yellow-400">★</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
