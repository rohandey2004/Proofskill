import React from 'react'

export default function ProjectCard({ project, onViewDetails }) {
  return (
    <div className="card hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-white">{project.name}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          project.status === 'verified' 
            ? 'bg-green-500/20 text-green-400' 
            : project.status === 'pending'
            ? 'bg-yellow-500/20 text-yellow-400'
            : 'bg-red-500/20 text-red-400'
        }`}>
          {project.status}
        </span>
      </div>

      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {project.skills?.slice(0, 3).map((skill, idx) => (
            <span key={idx} className="px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded">
              {skill}
            </span>
          ))}
          {project.skills?.length > 3 && (
            <span className="px-2 py-1 bg-slate-700 text-gray-400 text-xs rounded">
              +{project.skills.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-slate-700">
        <span className="text-gray-400 text-xs">Submitted {project.submittedDate}</span>
        <button
          onClick={() => onViewDetails(project)}
          className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold"
        >
          View Details →
        </button>
      </div>
    </div>
  )
}
