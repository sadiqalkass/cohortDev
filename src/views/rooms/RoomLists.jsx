import { useState } from "react"
import { useApp } from "../../context/AppContext"
import { toast } from "react-toastify"

export default function RoomLists() {
  const {rooms, user} = useApp

  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  const filteredRooms = rooms.filter(room => {
    const matchesFilter = filter === 'all' || 
      (filter === 'public' && !room.isPrivate) ||
      (filter === 'private' && room.isPrivate)
    
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const handleJoinRoom = async (room) => {
    setLoading(true)
    try {
      // TODO: Replace with actual API call
      const response = await joinRoom(room.id, user.$id)
      if (response.success) {
        toast.success(`Successfully joined ${room.name}!`)
      }
    } catch (error) {
      toast.error('Failed to join room' || error.message)
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const sendJoinReq = async (room) => {
    
  }

  const getRoomStatus = (room) => {
    const isFull = room.members.length >= room.maxMembers
    return {
      isFull,
      spotsLeft: room.maxMembers - room.members.length
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Collaboration Rooms</h1>
          <p className="text-gray-600">Browse and join rooms to start collaborating</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Search rooms by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Filter */}
            <div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
              >
                <option value="all">All Rooms</option>
                <option value="public">🌐 Public</option>
                <option value="private">🔒 Private</option>
              </select>
            </div>
          </div>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => {
              const { isFull, spotsLeft } = getRoomStatus(room)
              
              return (
                <div
                  key={room.id}
                  className={`rounded-lg shadow-lg overflow-hidden transition duration-300 hover:shadow-xl hover:scale-105 ${
                    room.isPrivate
                      ? 'bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300'
                      : 'bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300'
                  }`}
                >
                  {/* Room Header */}
                  <div className={`px-6 py-4 ${
                    room.isPrivate 
                      ? 'bg-gradient-to-r from-purple-500 to-purple-600' 
                      : 'bg-gradient-to-r from-blue-500 to-blue-600'
                  } text-white`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{room.name}</h3>
                        <p className="text-sm opacity-90">Code: {room.roomCode}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        room.isPrivate
                          ? 'bg-red-500 bg-opacity-80'
                          : 'bg-green-500 bg-opacity-80'
                      }`}>
                        {room.isPrivate ? '🔒 PRIVATE' : '🌐 PUBLIC'}
                      </span>
                    </div>
                  </div>

                  {/* Room Content */}
                  <div className="px-6 py-4">
                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {room.description || 'No description provided'}
                    </p>

                    {/* Room Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-white rounded p-3 text-center">
                        <p className="text-2xl font-bold text-gray-900">
                          {room.members.length}
                        </p>
                        <p className="text-xs text-gray-600">Members</p>
                      </div>
                      <div className="bg-white rounded p-3 text-center">
                        <p className="text-2xl font-bold text-gray-900">
                          {spotsLeft}
                        </p>
                        <p className="text-xs text-gray-600">Spots Left</p>
                      </div>
                    </div>

                    {/* Room Capacity Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-gray-700">Capacity</span>
                        <span className="text-xs text-gray-600">
                          {room.members.length}/{room.maxMembers}
                        </span>
                      </div>
                      <div className="w-full bg-gray-300 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            isFull ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${(room.members.length / room.maxMembers) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <p className="text-xs text-gray-600 mb-4">
                      📅 Created: {new Date(room.createdAt).toLocaleDateString()}
                    </p>

                    {/* Join Button */}
                    <button
                      onClick={room.isPrivate? () => sendJoinReq(room) :() => handleJoinRoom(room)}
                      disabled={isFull || loading}
                      className={`w-full py-2 rounded-lg font-bold transition duration-200 ${
                        isFull
                          ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                          : room.isPrivate
                          ? 'bg-purple-600 hover:bg-purple-700 text-white'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {isFull ? '❌ Room Full' : loading ? '⏳ Joining...' :room.isPrivate?'Send Request' : '✨ Join Room'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">😴 No rooms found</p>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

