import express from 'express'

const router = express.Router()

// Mock NFT data
const nfts = new Map([
  ['0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1', [
    {
      tokenId: '1',
      skill: 'React',
      level: 'Advanced',
      minted: '2024-02-01',
      ipfsMetadata: 'QmReactNFT...',
      image: 'https://api.example.com/nft/react.svg'
    },
    {
      tokenId: '2',
      skill: 'Solidity',
      level: 'Intermediate',
      minted: '2024-02-15',
      ipfsMetadata: 'QmSolidityNFT...',
      image: 'https://api.example.com/nft/solidity.svg'
    }
  ]]
])

// Get user NFTs
router.get('/user/:address', (req, res) => {
  const { address } = req.params
  const userNFTs = nfts.get(address) || []
  res.json(userNFTs)
})

// Get NFT metadata
router.get('/:tokenId/metadata', (req, res) => {
  const { tokenId } = req.params

  // Search across all users
  for (const userNFTs of nfts.values()) {
    const nft = userNFTs.find(n => n.tokenId === tokenId)
    if (nft) {
      return res.json({
        tokenId,
        ...nft,
        metadata: {
          name: `${nft.skill} Badge - ${nft.level}`,
          description: `Verified ${nft.level} skill in ${nft.skill}`,
          image: nft.image
        }
      })
    }
  }

  res.status(404).json({ error: 'NFT not found' })
})

// Get leaderboard
router.get('/leaderboard', (req, res) => {
  const { limit = 10 } = req.query

  const leaderboard = Array.from(nfts.entries())
    .map(([address, userNFTs]) => ({
      address,
      totalNFTs: userNFTs.length,
      skills: userNFTs.map(n => n.skill)
    }))
    .sort((a, b) => b.totalNFTs - a.totalNFTs)
    .slice(0, parseInt(limit))

  res.json(leaderboard)
})

export default router
