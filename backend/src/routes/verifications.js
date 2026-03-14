import express from 'express'
import { v4 as uuidv4 } from 'uuid'

const router = express.Router()

// Mock verifications data
const verifications = new Map()

// Request verification
router.post('/request', (req, res) => {
  try {
    const { developer, skill, projectId, description } = req.body

    if (!developer || !skill || !projectId) {
      return res.status(400).json({
        error: 'Developer, skill, and projectId required'
      })
    }

    const verificationId = uuidv4()
    const verification = {
      id: verificationId,
      developer,
      skill,
      projectId,
      description,
      status: 'pending',
      requestedAt: new Date().toISOString(),
      mentor: null,
      mentorSignature: null,
      approvedAt: null
    }

    verifications.set(verificationId, verification)

    res.status(201).json(verification)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get pending reviews
router.get('/pending', (req, res) => {
  const pendingReviews = Array.from(verifications.values())
    .filter(v => v.status === 'pending')

  res.json(pendingReviews)
})

// Approve verification
router.post('/:id/approve', (req, res) => {
  try {
    const { id } = req.params
    const { signature, mentor } = req.body

    const verification = verifications.get(id)
    if (!verification) {
      return res.status(404).json({ error: 'Verification not found' })
    }

    verification.status = 'approved'
    verification.mentor = mentor
    verification.mentorSignature = signature
    verification.approvedAt = new Date().toISOString()

    verifications.set(id, verification)

    res.json({
      success: true,
      verification,
      message: 'Skill verified! NFT badge will be minted.'
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get verifications by developer
router.get('/developer/:address', (req, res) => {
  const { address } = req.params
  const developerVerifications = Array.from(verifications.values())
    .filter(v => v.developer.toLowerCase() === address.toLowerCase())

  res.json(developerVerifications)
})

export default router
