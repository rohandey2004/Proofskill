import React from 'react'
import { useParams } from 'react-router-dom'
import SkillBadge from '@/components/SkillBadge'
import ReputationGraph from '@/components/ReputationGraph'

export default function DeveloperProfile() {
  const { address } = useParams()

  const developer = {
    name: 'Alex Johnson',
    address,
    bio: 'Full-stack Web3 developer with 5+ years of experience',
    reputationScore: 850,
    skills: [
      { name: 'React', level: 'advanced', verifications: 8 },
      { name: 'Solidity', level: 'advanced', verifications: 6 },
      { name: 'Web3', level: 'intermediate', verifications: 5 },
      { name: 'Node.js', level: 'advanced', verifications: 7 }
    ],
    projects: 12,
    verifications: 8,
    nfts: 8,
    joinDate: 'January 2024'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile Header */}
      <div className="card mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">{developer.name}</h1>
            <p className="text-gray-400 font-mono mb-4">{developer.address}</p>
            <p className="text-gray-300 mb-4">{developer.bio}</p>
            <div className="flex gap-6 text-sm">
              <span className="text-gray-400">Joined {developer.joinDate}</span>
              <span className="text-gray-400">{developer.projects} Projects</span>
              <span className="text-gray-400">{developer.nfts} NFT Badges</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold text-indigo-400 mb-2">{developer.reputationScore}</div>
            <div className="text-gray-400 text-sm mb-6">Reputation Score</div>
            <button className="btn-primary">Connect</button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-12">
        {[
          { label: 'Verified Skills', value: developer.skills.length, icon: '✅' },
          { label: 'NFT Badges', value: developer.nfts, icon: '🏆' },
          { label: 'Projects', value: developer.projects, icon: '📁' },
          { label: 'Reputation', value: developer.reputationScore, icon: '⭐' }
        ].map((stat, idx) => (
          <div key={idx} className="card text-center">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Verified Skills</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {developer.skills.map((skill, idx) => (
            <SkillBadge key={idx} {...skill} />
          ))}
        </div>
      </div>

      {/* Reputation Graph */}
      <ReputationGraph />
    </div>
  )
}
