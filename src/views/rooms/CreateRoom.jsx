import { useState } from 'react'
import { useApp } from '../../context/AppContext'

export default function CreateRoom() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    maxMembers: '10',
    isPrivate: false,
    adminId: JSON.parse(localStorage.getItem("user")).$id
  })
  const {createRoom} = useApp()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!formData.name.trim()) {
        setError('Room name is required')
        setLoading(false)
        return
      }

      if (formData.name.length < 3) {
        setError('Room name must be at least 3 characters')
        setLoading(false)
        return
      }

      if (formData.maxMembers < 2 || formData.maxMembers > 100) {
        setError('Max members must be between 2 and 100')
        setLoading(false)
        return
      }

      const {name, description, maxMembers, isPrivate, adminId} = formData
      const response = await createRoom(
        name.trim(),
        description.trim(),
        adminId,
        maxMembers,
        isPrivate
      )
      if (response.success) {
        setFormData({
          name: '',
          description: '',
          maxMembers: '10',
          isPrivate: false,  
      })
    setSuccess(true)
    }
    } catch (err) {
      setError(err.message || 'Failed to create room')
      console.error('Create room error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-3">
            <h1 className="text-xl font-bold text-white">Create Collaboration Room</h1>
            <p className="text-blue-100 mt-2">Start a new space for your team to collaborate</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
                <p className="text-red-700 font-semibold">❌ {error}</p>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <p className="text-green-700 font-semibold">✅ Room created successfully!</p>
              </div>
            )}

            <div className="space-y-6">
              {/* Room Name */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Room Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Web Dev Team, AI Hackathon Squad"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={50}
                  disabled={loading}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                />
                <small className="text-gray-500 mt-1 block">
                  {formData.name.length}/50 characters
                </small>
              </div>

              {/* Room Description */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="What is this room about?"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={200}
                  disabled={loading}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 disabled:bg-gray-100 resize-none"
                />
                <small className="text-gray-500 mt-1 block">
                  {formData.description.length}/200 characters
                </small>
              </div>

              {/* Max Members */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Max Members <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="2"
                  max="100"
                  value={formData.maxMembers}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                />
                <small className="text-gray-500 mt-1 block">Between 2-100 members</small>
              </div>

              {/* Private Room Toggle */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="flex items-start cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPrivate}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 mt-1"
                  />
                  <span className="ml-3">
                    <span className="font-bold text-gray-700 block">Private Room</span>
                    <p className="text-sm text-gray-600 mt-1">
                      {formData.isPrivate
                        ? '🔒 Only invited members can join'
                        : '🌐 Anyone can join with the room code'}
                    </p>
                  </span>
                </label>
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-sm text-blue-900">
                  <strong>💡 Pro Tip:</strong> Start with a smaller room and invite friends. You can always expand later!
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? '⏳ Creating...' : '✨ Create Room'}
                </button>
                <button
                  type="button"
                  disabled={loading}
                  className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>

              {/* Link to Join Room */}
              <p className="text-center text-gray-600 mt-6">
                Want to join an existing room?{' '}
                <button className="text-blue-600 font-bold hover:underline bg-none border-none cursor-pointer p-0">
                  Join Room
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}