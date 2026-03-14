import express from 'express'
import { body, validationResult } from 'express-validator'
import { v4 as uuidv4 } from 'uuid'
import { recoverMessageAddress } from 'ethers'

const router = express.Router()

// In-memory storage (replace with database)
const nonces = new Map()
const users = new Map()

// Get nonce for signing
router.get('/nonce/:address', (req, res) => {
  const { address } = req.params
  const nonce = uuidv4()
  nonces.set(address, nonce)
  res.json({ nonce })
})

// Verify signature
router.post('/verify', async (req, res) => {
  try {
    const { address, signature, nonce } = req.body

    // Verify nonce
    const storedNonce = nonces.get(address)
    if (!storedNonce || storedNonce !== nonce) {
      return res.status(401).json({ error: 'Invalid nonce' })
    }

    // Verify signature
    const message = `ProofSkill Auth: ${nonce}`
    const recoveredAddress = await recoverMessageAddress(message, signature)

    if (recoveredAddress.toLowerCase() !== address.toLowerCase()) {
      return res.status(401).json({ error: 'Invalid signature' })
    }

    // Clean up nonce
    nonces.delete(address)

    // Create/update user
    const user = {
      address,
      createdAt: new Date(),
      lastLogin: new Date()
    }
    users.set(address, user)

    res.json({
      success: true,
      address,
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
