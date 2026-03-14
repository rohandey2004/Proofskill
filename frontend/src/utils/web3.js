import { ethers } from 'ethers'

// Contract ABIs (simplified versions)
export const SKILL_VERIFICATION_ABI = [
  'function requestVerification(string skillName, string projectHash) external',
  'function approveVerification(uint256 verificationId) external',
  'function getVerification(uint256 id) external view returns (tuple(address developer, string skill, address mentor, bool approved))',
  'event VerificationRequested(uint256 indexed id, address indexed developer, string skill)',
  'event VerificationApproved(uint256 indexed id, address indexed mentor)'
]

export const SKILL_NFT_ABI = [
  'function mint(address to, string memory skillName, string memory uri) external',
  'function balanceOf(address owner) external view returns (uint256)',
  'function tokenOfOwnerByIndex(address owner, uint256 index) external view returns (uint256)',
  'event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)'
]

export const REPUTATION_ABI = [
  'function getScore(address user) external view returns (uint256)',
  'function addScore(address user, uint256 amount) external',
  'function getLeaderboard(uint256 limit) external view returns (tuple(address user, uint256 score)[])'
]

// Contract addresses (to be updated with actual addresses)
export const CONTRACTS = {
  skillVerification: import.meta.env.REACT_APP_SKILL_VERIFICATION_ADDRESS || '',
  skillNFT: import.meta.env.REACT_APP_SKILL_NFT_ADDRESS || '',
  reputation: import.meta.env.REACT_APP_REPUTATION_ADDRESS || ''
}

// Network configuration
export const POLYGON_CONFIG = {
  chainId: '0x89',
  chainName: 'Polygon',
  rpcUrls: ['https://polygon-rpc.com'],
  nativeCurrency: {
    name: 'MATIC',
    symbol: 'MATIC',
    decimals: 18
  },
  blockExplorerUrls: ['https://polygonscan.com']
}

export const switchToPolygon = async () => {
  if (!window.ethereum) return false

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: POLYGON_CONFIG.chainId }]
    })
    return true
  } catch (error) {
    if (error.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [POLYGON_CONFIG]
        })
        return true
      } catch (addError) {
        console.error('Failed to add Polygon network:', addError)
        return false
      }
    }
    console.error('Failed to switch to Polygon:', error)
    return false
  }
}

export const getContractInstance = (signer, contractAddress, abi) => {
  return new ethers.Contract(contractAddress, abi, signer)
}
