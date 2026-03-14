import express from 'express'

const router = express.Router()

// Mock developer data
const developers = new Map([
  ['0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1', {
    address: '0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1',
    name: 'Alex Johnson',
    bio: 'Full-stack Web3 developer',
    reputationScore: 850,
    joinDate: '2024-01-15',
    skills: ['React', 'Solidity', 'Web3', 'Node.js'],
    projects: 12,
    verifications: 8,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  }],
  ['0x8ba1f109551bD432803012645Ac136ddd64DBA72', {
    address: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    name: 'Sarah Chen',
    bio: 'Smart contract specialist',
    reputationScore: 920,
    joinDate: '2024-01-10',
    skills: ['Solidity', 'Hardhat', 'Security Audit'],
    projects: 8,
    verifications: 10,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  }]
])

// Get developer profile
router.get('/:address', (req, res) => {
  const { address } = req.params
  const developer = developers.get(address)

  if (!developer) {
    return res.status(404).json({ error: 'Developer not found' })
  }

  res.json(developer)
})

// Update developer profile
router.put('/:address', (req, res) => {
  const { address } = req.params
  const updates = req.body

  let developer = developers.get(address)
  if (!developer) {
    developer = { address, ...updates }
  } else {
    developer = { ...developer, ...updates }
  }

  developers.set(address, developer)
  res.json(developer)
})

// Search developers
router.get('/search', (req, res) => {
  const { q } = req.query
  const query = q?.toLowerCase() || ''

  const results = Array.from(developers.values()).filter(dev =>
    dev.name.toLowerCase().includes(query) ||
    dev.address.toLowerCase().includes(query) ||
    dev.skills.some(skill => skill.toLowerCase().includes(query))
  )

  res.json(results)
})

// Get developer skills
router.get('/:address/skills', (req, res) => {
  const { address } = req.params
  const developer = developers.get(address)

  if (!developer) {
    return res.status(404).json({ error: 'Developer not found' })
  }

  res.json({ skills: developer.skills || [] })
})

// Get reputation score
router.get('/:address/reputation', (req, res) => {
  const { address } = req.params
  const developer = developers.get(address)

  if (!developer) {
    return res.status(404).json({ error: 'Developer not found' })
  }

  res.json({
    address,
    reputationScore: developer.reputationScore,
    level: developer.reputationScore > 900 ? 'Expert' : 
           developer.reputationScore > 700 ? 'Advanced' : 
           'Intermediate'
  })
})

export default router
