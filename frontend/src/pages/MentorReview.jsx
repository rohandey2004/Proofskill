import React, { useState } from 'react'

export default function MentorReview() {
  const [reviews] = useState([
    {
      id: 1,
      developer: '0x742d35Cc6634C0532925a3b844Bc2e703f4eD4b1',
      projectName: 'Web3 DApp',
      skill: 'React',
      submittedDate: '2 days ago',
      description: 'Built a fully functional DApp with ethers.js and React'
    }
  ])

  const [selectedReview, setSelectedReview] = useState(null)

  const handleApprove = (reviewId) => {
    console.log('Approving review:', reviewId)
    alert('Skill verification approved! NFT badge will be minted.')
  }

  const handleReject = (reviewId) => {
    console.log('Rejecting review:', reviewId)
    alert('Skill verification rejected.')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-8">Review Projects</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Reviews List */}
        <div className="md:col-span-1">
          <div className="card sticky top-20">
            <h2 className="text-xl font-bold text-white mb-4">Pending Reviews</h2>
            <div className="space-y-2">
              {reviews.map((review) => (
                <button
                  key={review.id}
                  onClick={() => setSelectedReview(review)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedReview?.id === review.id
                      ? 'bg-indigo-600'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                >
                  <p className="text-white font-semibold text-sm">{review.projectName}</p>
                  <p className="text-gray-400 text-xs">{review.skill}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Review Details */}
        <div className="md:col-span-2">
          {selectedReview ? (
            <div className="card">
              <h2 className="text-2xl font-bold text-white mb-6">Review Details</h2>

              <div className="space-y-6">
                {/* Developer Info */}
                <div>
                  <p className="text-gray-400 text-sm mb-1">Developer</p>
                  <p className="text-white font-mono">{selectedReview.developer}</p>
                </div>

                {/* Project Info */}
                <div>
                  <p className="text-gray-400 text-sm mb-1">Project</p>
                  <h3 className="text-white text-lg font-semibold">{selectedReview.projectName}</h3>
                </div>

                {/* Skill */}
                <div>
                  <p className="text-gray-400 text-sm mb-1">Skill to Verify</p>
                  <p className="text-indigo-400 text-lg font-semibold">{selectedReview.skill}</p>
                </div>

                {/* Description */}
                <div>
                  <p className="text-gray-400 text-sm mb-1">Description</p>
                  <p className="text-white">{selectedReview.description}</p>
                </div>

                {/* Project Links */}
                <div className="bg-slate-700 p-4 rounded-lg">
                  <p className="text-white font-semibold mb-2">Project Links</p>
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 block mb-1">View on IPFS →</a>
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 block">View on GitHub →</a>
                </div>

                {/* Your Decision */}
                <div>
                  <label className="block text-white font-semibold mb-2">Your Decision</label>
                  <textarea
                    placeholder="Add your review notes (optional)"
                    rows="3"
                    className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  ></textarea>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={() => handleApprove(selectedReview.id)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                  >
                    ✓ Approve & Sign
                  </button>
                  <button
                    onClick={() => handleReject(selectedReview.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                  >
                    ✗ Reject
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card text-center py-12">
              <p className="text-gray-400 text-lg">Select a review to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
