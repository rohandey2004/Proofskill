import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import DeveloperProfile from './pages/DeveloperProfile'
import Projects from './pages/Projects'
import UploadProject from './pages/UploadProject'
import MentorReview from './pages/MentorReview'
import SearchDevelopers from './pages/SearchDevelopers'

function App() {
  const { account, connect, isConnected } = useAuthStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initWeb3 = async () => {
      try {
        if (window.ethereum) {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' })
          if (accounts.length > 0) {
            connect(accounts[0])
          }
        }
      } catch (error) {
        console.error('Failed to initialize Web3:', error)
      } finally {
        setLoading(false)
      }
    }

    initWeb3()
  }, [connect])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-white text-2xl">Loading ProofSkill...</div>
      </div>
    )
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={isConnected ? <Dashboard /> : <Navigate to="/" />} />
            <Route path="/developer/:address" element={<DeveloperProfile />} />
            <Route path="/projects" element={isConnected ? <Projects /> : <Navigate to="/" />} />
            <Route path="/upload" element={isConnected ? <UploadProject /> : <Navigate to="/" />} />
            <Route path="/mentor/review" element={isConnected ? <MentorReview /> : <Navigate to="/" />} />
            <Route path="/search" element={<SearchDevelopers />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
