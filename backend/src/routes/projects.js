import express from 'express'
import multer from 'multer'

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage() })

// Mock projects data
const projects = new Map([
  ['1', {
    id: '1',
    developer: '0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1',
    name: 'Web3 DApp',
    description: 'Built a decentralized application with React and ethers.js',
    skills: ['React', 'Solidity', 'Web3'],
    status: 'verified',
    submittedDate: '2024-02-21',
    ipfsHash: 'QmVeryLongHashHere...',
    github: 'https://github.com/example/web3-dapp',
    demo: 'https://web3-dapp.example.com'
  }],
  ['2', {
    id: '2',
    developer: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    name: 'Smart Contract Suite',
    description: 'Collection of audited smart contracts for DeFi',
    skills: ['Solidity', 'Hardhat', 'Security'],
    status: 'pending',
    submittedDate: '2024-03-09',
    ipfsHash: 'QmAnotherHashHere...',
    github: 'https://github.com/example/contracts'
  }]
])

// Upload project
router.post('/upload', upload.single('file'), (req, res) => {
  try {
    const { name, description, skills, github, demo } = req.body
    const developer = req.headers['x-developer-address']

    if (!developer) {
      return res.status(400).json({ error: 'Developer address required' })
    }

    const projectId = Math.random().toString(36).substr(2, 9)
    const project = {
      id: projectId,
      developer,
      name,
      description,
      skills: skills ? skills.split(',').map(s => s.trim()) : [],
      status: 'pending',
      submittedDate: new Date().toISOString().split('T')[0],
      ipfsHash: 'QmHashPlaceholder...',
      github,
      demo
    }

    projects.set(projectId, project)
    res.status(201).json(project)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get projects by developer
router.get('/developer/:address', (req, res) => {
  const { address } = req.params
  const developerProjects = Array.from(projects.values()).filter(
    p => p.developer.toLowerCase() === address.toLowerCase()
  )
  res.json(developerProjects)
})

// Get project details
router.get('/:id', (req, res) => {
  const { id } = req.params
  const project = projects.get(id)

  if (!project) {
    return res.status(404).json({ error: 'Project not found' })
  }

  res.json(project)
})

// List all projects
router.get('/', (req, res) => {
  const allProjects = Array.from(projects.values())
  res.json(allProjects)
})

export default router
