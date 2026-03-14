import React from 'react'

export default function DeveloperCard({ developer, onViewProfile }) {
  return (
    <div className="card hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{developer.name}</h3>
          <p className="text-gray-400 text-sm font-mono">{developer.address.slice(0, 10)}...</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-indigo-400">{developer.reputationScore}</div>
          <div className="text-xs text-gray-400">Reputation</div>
        </div>
      </div>

      <p className="text-gray-400 text-sm mb-4">{developer.bio}</p>

      <div className="mb-4">
        <p className="text-white text-sm font-semibold mb-2">Skills</p>
        <div className="flex flex-wrap gap-2">
          {developer.skills?.slice(0, 4).map((skill, idx) => (
            <span key={idx} className="px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-slate-700">
        <div className="text-sm">
          <span className="text-gray-400">{developer.projects || 0} Projects</span>
          <span className="text-gray-600 mx-2">•</span>
          <span className="text-gray-400">{developer.verifications || 0} Verified</span>
        </div>
        <button
          onClick={() => onViewProfile(developer)}
          className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold"
        >
          View Profile →
        </button>
      </div>
    </div>
  )
}
