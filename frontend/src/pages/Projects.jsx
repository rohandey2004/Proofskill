import React, { useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import { useAuthStore } from '@/store/authStore'

export default function Projects() {
  const { account } = useAuthStore()
  const [projects] = useState([
    {
      id: 1,
      name: 'Web3 DApp',
      description: 'Built a decentralized application with React and ethers.js',
      skills: ['React', 'Solidity', 'Web3'],
      status: 'verified',
      submittedDate: '2 weeks ago'
    },
    {
      id: 2,
      name: 'Smart Contract Suite',
      description: 'Collection of audited smart contracts for DeFi',
      skills: ['Solidity', 'Hardhat', 'Security'],
      status: 'pending',
      submittedDate: '5 days ago'
    }
  ])

  const [filter, setFilter] = useState('all')

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.status === filter)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">Your Projects</h1>
        <button className="btn-primary">+ Upload New Project</button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-8">
        {['all', 'verified', 'pending', 'rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
              filter === status
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onViewDetails={() => {}} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-xl mb-4">No projects found</p>
          <button className="btn-primary">Upload your first project</button>
        </div>
      )}
    </div>
  )
}
