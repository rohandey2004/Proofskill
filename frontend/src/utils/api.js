import axios from 'axios'

const API_BASE_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:5000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

// Auth endpoints
export const authAPI = {
  getNonce: (address) => apiClient.get(`/auth/nonce/${address}`),
  verifySignature: (address, signature, nonce) =>
    apiClient.post('/auth/verify', { address, signature, nonce })
}

// Developer endpoints
export const developerAPI = {
  getProfile: (address) => apiClient.get(`/developers/${address}`),
  updateProfile: (address, data) => apiClient.put(`/developers/${address}`, data),
  searchDevelopers: (query) => apiClient.get(`/developers/search`, { params: { q: query } }),
  getDeveloperSkills: (address) => apiClient.get(`/developers/${address}/skills`),
  getReputationScore: (address) => apiClient.get(`/developers/${address}/reputation`)
}

// Project endpoints
export const projectAPI = {
  uploadProject: (formData) => apiClient.post('/projects/upload', formData),
  getProjects: (address) => apiClient.get(`/projects/developer/${address}`),
  getProjectDetails: (projectId) => apiClient.get(`/projects/${projectId}`),
  listAllProjects: () => apiClient.get('/projects')
}

// Verification endpoints
export const verificationAPI = {
  requestVerification: (data) => apiClient.post('/verifications/request', data),
  getPendingReviews: () => apiClient.get('/verifications/pending'),
  approveVerification: (verificationId, signature) =>
    apiClient.post(`/verifications/${verificationId}/approve`, { signature }),
  getVerifications: (address) => apiClient.get(`/verifications/developer/${address}`)
}

// NFT endpoints
export const nftAPI = {
  getUserNFTs: (address) => apiClient.get(`/nft/user/${address}`),
  getNFTMetadata: (tokenId) => apiClient.get(`/nft/${tokenId}/metadata`)
}

export default apiClient
