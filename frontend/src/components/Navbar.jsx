import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export default function Navbar() {
  const { account, isConnected, connect, disconnect, formatAddress } = useAuthStore()

  const handleConnect = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask')
      return
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      connect(accounts[0])
    } catch (error) {
      console.error('Failed to connect:', error)
    }
  }

  return (
    <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold gradient-text">ProofSkill</div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white transition">Home</Link>
            {isConnected && (
              <>
                <Link to="/dashboard" className="text-gray-300 hover:text-white transition">Dashboard</Link>
                <Link to="/projects" className="text-gray-300 hover:text-white transition">Projects</Link>
              </>
            )}
            <Link to="/search" className="text-gray-300 hover:text-white transition">Developers</Link>
          </div>

          {/* Auth Button */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <>
                <span className="text-gray-300">{formatAddress(account)}</span>
                <button
                  onClick={disconnect}
                  className="btn-secondary"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={handleConnect}
                className="btn-primary"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
