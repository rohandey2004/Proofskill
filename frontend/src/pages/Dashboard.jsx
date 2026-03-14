import React, { useState, useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import ReputationGraph from '@/components/ReputationGraph'
import SkillBadge from '@/components/SkillBadge'
import ProjectCard from '@/components/ProjectCard'

export default function Dashboard() {
  const { account } = useAuthStore()
  const [userRole, setUserRole] = useState('developer')
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Web3 DApp',
      description: 'Built a decentralized application with React and ethers.js',
      skills: ['React', 'Solidity', 'Web3'],
      status: 'verified',
      submittedDate: '2 weeks ago'
    }
  ])
  const [skills, setSkills] = useState([
    { name: 'React', level: 'advanced', verifications: 5 },
    { name: 'Solidity', level: 'intermediate', verifications: 3 }
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2">Your Dashboard</h1>
        <p className="text-gray-400">Welcome, {account?.slice(0, 10)}...</p>
      </div>

      {/* Role Selection */}
      <div className="mb-8 flex gap-4">
        {['developer', 'mentor', 'recruiter'].map((role) => (
          <button
            key={role}
            onClick={() => setUserRole(role)}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors capitalize ${
              userRole === role
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* Developer View */}
      {userRole === 'developer' && (
        <div className="space-y-12">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Reputation Score', value: '850', icon: '⭐' },
              { label: 'Verified Skills', value: skills.length, icon: '✅' },
              { label: 'Projects', value: projects.length, icon: '📁' },
              { label: 'NFT Badges', value: '5', icon: '🏆' }
            ].map((stat, idx) => (
              <div key={idx} className="card">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Reputation Graph */}
          <ReputationGraph />

          {/* Skills */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Your Skills</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, idx) => (
                <SkillBadge key={idx} {...skill} />
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Your Projects</h2>
              <button className="btn-primary">+ Upload Project</button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onViewDetails={() => {}} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mentor View */}
      {userRole === 'mentor' && (
        <div className="space-y-12">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Approvals Given', value: '24', icon: '✓' },
              { label: 'Pending Reviews', value: '7', icon: '⏳' },
              { label: 'Rating', value: '4.9', icon: '⭐' },
              { label: 'Earnings', value: '50 MATIC', icon: '💰' }
            ].map((stat, idx) => (
              <div key={idx} className="card">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6">Pending Reviews</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="bg-slate-700 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="text-white font-semibold">Web3 Project #{idx}</h3>
                    <p className="text-gray-400 text-sm">Submitted 2 days ago</p>
                  </div>
                  <button className="btn-primary">Review</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recruiter View */}
      {userRole === 'recruiter' && (
        <div className="space-y-12">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Saved Developers', value: '15', icon: '💾' },
              { label: 'Messages', value: '8', icon: '💬' },
              { label: 'Searches', value: '42', icon: '🔍' },
              { label: 'Starred', value: '12', icon: '⭐' }
            ].map((stat, idx) => (
              <div key={idx} className="card">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6">Search by Skills</h2>
            <input
              type="text"
              placeholder="Search for React, Solidity, Web3..."
              className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}
    </div>
  )
}
