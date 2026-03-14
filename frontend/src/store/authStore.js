import { create } from 'zustand'
import { ethers } from 'ethers'

export const useAuthStore = create((set) => ({
  account: null,
  provider: null,
  signer: null,
  isConnected: false,
  userRole: null, // 'developer', 'mentor', 'recruiter'

  connect: async (address) => {
    if (!window.ethereum) {
      alert('Please install MetaMask')
      return
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      
      set({
        account: address || await signer.getAddress(),
        provider,
        signer,
        isConnected: true
      })
    } catch (error) {
      console.error('Failed to connect:', error)
    }
  },

  disconnect: () => {
    set({
      account: null,
      provider: null,
      signer: null,
      isConnected: false,
      userRole: null
    })
  },

  setUserRole: (role) => set({ userRole: role }),

  formatAddress: (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }
}))
