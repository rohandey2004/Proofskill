import React, { useState } from 'react'

export default function UploadProject() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    skills: '',
    github: '',
    demo: '',
    file: null
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, file: e.target.files[0] }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Uploading project:', formData)
    alert('Project uploaded successfully!')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-8">Upload Your Project</h1>

      <form onSubmit={handleSubmit} className="card">
        <div className="space-y-6">
          {/* Project Name */}
          <div>
            <label className="block text-white font-semibold mb-2">Project Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Web3 DApp"
              className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-white font-semibold mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your project and what you built..."
              rows="4"
              className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            ></textarea>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-white font-semibold mb-2">Skills Used (comma-separated)</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              placeholder="React, Solidity, Web3"
              className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Links */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-white font-semibold mb-2">GitHub Link</label>
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleInputChange}
                placeholder="https://github.com/..."
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Demo/Website</label>
              <input
                type="url"
                name="demo"
                value={formData.demo}
                onChange={handleInputChange}
                placeholder="https://..."
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-white font-semibold mb-2">Project File (ZIP)</label>
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500 transition">
              <input
                type="file"
                onChange={handleFileChange}
                accept=".zip"
                className="hidden"
                id="file-input"
              />
              <label htmlFor="file-input" className="cursor-pointer">
                <p className="text-gray-400">Drag your file here or click to browse</p>
                <p className="text-sm text-gray-500 mt-1">ZIP files up to 100MB</p>
                {formData.file && (
                  <p className="text-indigo-400 mt-2">{formData.file.name}</p>
                )}
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Upload Project
            </button>
            <button
              type="button"
              className="btn-secondary flex-1"
              onClick={() => window.history.back()}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
