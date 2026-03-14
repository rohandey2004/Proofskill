import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

export default function Home() {
  const { isConnected } = useAuthStore()

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
          Verify Your Skills on Blockchain
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          ProofSkill is the decentralized platform where developers prove their skills through real projects,
          mentors validate achievements, and recruiters find verified talent.
        </p>
        <div className="flex justify-center gap-4">
          {isConnected ? (
            <>
              <Link to="/dashboard" className="btn-primary text-lg px-8 py-3">
                Go to Dashboard
              </Link>
              <Link to="/projects" className="btn-secondary text-lg px-8 py-3">
                View Projects
              </Link>
            </>
          ) : (
            <button className="btn-primary text-lg px-8 py-3">
              Get Started
            </button>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Why ProofSkill?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: '🔗',
              title: 'Blockchain Verified',
              description: 'All skills verified and stored on Polygon blockchain for permanence and transparency'
            },
            {
              icon: '🎓',
              title: 'Mentor Approved',
              description: 'Industry experts review and approve projects to ensure skill authenticity'
            },
            {
              icon: '🏆',
              title: 'NFT Badges',
              description: 'Earn collectible NFT badges that prove your verified skills to employers'
            },
            {
              icon: '📊',
              title: 'Reputation System',
              description: 'Build a transparent reputation score based on verified skills and project quality'
            },
            {
              icon: '🔍',
              title: 'Searchable Talent',
              description: 'Recruiters can easily find verified developers with specific skill sets'
            },
            {
              icon: '⚡',
              title: 'Web3 Native',
              description: 'Connect with your wallet, no accounts or passwords needed'
            }
          ].map((feature, idx) => (
            <div key={idx} className="card text-center hover:border-purple-500 transition-colors">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center mb-16">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Developer Uploads Project',
              description: 'Upload your completed project to IPFS and request skill verification'
            },
            {
              step: '2',
              title: 'Mentor Reviews & Approves',
              description: 'Mentors review the project and sign their approval with their wallet'
            },
            {
              step: '3',
              title: 'NFT Badge Minted',
              description: 'Smart contract automatically mints an NFT skill badge to your wallet'
            }
          ].map((item, idx) => (
            <div key={idx} className="relative">
              <div className="card">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 mt-4">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
              {idx < 2 && <div className="hidden md:block absolute top-24 -right-4 text-3xl text-indigo-500">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Prove Your Skills?</h2>
          <p className="text-xl text-gray-100 mb-8">
            Join thousands of developers building verified on-chain credentials.
          </p>
          {!isConnected && (
            <button className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition text-lg">
              Connect Wallet & Get Started
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
