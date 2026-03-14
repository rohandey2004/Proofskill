import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import developerRoutes from './routes/developers.js'
import projectRoutes from './routes/projects.js'
import verificationRoutes from './routes/verifications.js'
import nftRoutes from './routes/nft.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/developers', developerRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/verifications', verificationRoutes)
app.use('/api/nft', nftRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    status: err.status || 500
  })
})

app.listen(PORT, () => {
  console.log(`ProofSkill Backend running on port ${PORT}`)
})
