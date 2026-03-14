import React, { useState } from 'react'
import DeveloperCard from '@/components/DeveloperCard'

export default function SearchDevelopers() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('all')
  const [developers] = useState([
    {
      id: 1,
      name: 'Alex Johnson',
      address: '0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1',
      bio: 'Full-stack Web3 developer',
      skills: ['React', 'Solidity', 'Web3', 'Node.js'],
      reputationScore: 850,
      projects: 12,
      verifications: 8
    },
    {
      id: 2,
      name: 'Sarah Chen',
      address: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
      bio: 'Smart contract specialist',
      skills: ['Solidity', 'Hardhat', 'Security Audit'],
      reputationScore: 920,
      projects: 8,
      verifications: 10
    }
  ])

  const skills = ['All', 'React', 'Solidity', 'Web3', 'Node.js', 'TypeScript', 'Python']

  const filteredDevelopers = developers.filter(dev => {
    const matchesQuery = dev.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        dev.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSkill = selectedSkill === 'all' || dev.skills.includes(selectedSkill)
    return matchesQuery && matchesSkill
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-2">Find Verified Developers</h1>
      <p className="text-gray-400 mb-8">Search by name, address, or skills</p>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search developers by name or address..."
          className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-slate-700"
        />
      </div>

      {/* Skills Filter */}
      <div className="mb-8">
        <p className="text-gray-400 text-sm mb-3">Filter by Skills</p>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <button
              key={skill}
              onClick={() => setSelectedSkill(skill === 'All' ? 'all' : skill)}
              className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                (skill === 'All' && selectedSkill === 'all') || selectedSkill === skill
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mb-8">
        <p className="text-gray-400 text-sm mb-4">{filteredDevelopers.length} developer(s) found</p>
      </div>

      {/* Developers Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevelopers.map((developer) => (
          <DeveloperCard
            key={developer.id}
            developer={developer}
            onViewProfile={() => window.location.href = `/developer/${developer.address}`}
          />
        ))}
      </div>

      {filteredDevelopers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-xl">No developers found</p>
        </div>
      )}
    </div>
  )
}
