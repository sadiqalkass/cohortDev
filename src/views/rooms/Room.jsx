import { useState, useEffect, useRef } from 'react'

export default function Room() {
  const [activeTab, setActiveTab] = useState('chat')
  const [selectedRoomId, setSelectedRoomId] = useState('1')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: '1',
      userId: 'user-123',
      userName: 'John Dev',
      avatar: '👨‍💻',
      message: 'Hey team! Let\'s start working on the API integration',
      timestamp: '10:30 AM',
      isCurrentUser: true
    },
    {
      id: '2',
      userId: 'user-456',
      userName: 'Sarah Code',
      avatar: '👩‍💻',
      message: 'Sounds good! I\'ll handle the frontend part',
      timestamp: '10:31 AM',
      isCurrentUser: false
    },
    {
      id: '3',
      userId: 'user-789',
      userName: 'Mike Dev',
      avatar: '👨‍💼',
      message: 'Great! I\'ll work on the backend authentication',
      timestamp: '10:32 AM',
      isCurrentUser: false
    },
  ])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  // Mock joined rooms data
  const [joinedRooms] = useState([
    {
      id: '1',
      name: 'Web Dev Team',
      unreadCount: 3,
      lastMessage: 'Great! I\'ll work on the backend authentication',
      isPrivate: false,
    },
    {
      id: '2',
      name: 'AI Hackathon',
      unreadCount: 0,
      lastMessage: 'Let\'s discuss the ML model',
      isPrivate: true,
    },
    {
      id: '3',
      name: 'Mobile Devs',
      unreadCount: 5,
      lastMessage: 'React Native is amazing!',
      isPrivate: false,
    },
  ])

  // Current room data
  const [roomData] = useState({
    id: '1',
    name: 'Web Dev Team',
    description: 'Frontend and backend collaboration',
    members: [
      { id: 'user-123', name: 'John Dev', avatar: '👨‍💻', status: 'online' },
      { id: 'user-456', name: 'Sarah Code', avatar: '👩‍💻', status: 'online' },
      { id: 'user-789', name: 'Mike Dev', avatar: '👨‍💼', status: 'offline' },
    ],
    roomCode: 'WEBDEV',
    isPrivate: false,
  })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    setLoading(true)
    try {
      const newMsg = {
        id: Date.now().toString(),
        userId: 'user-123',
        userName: 'You',
        avatar: '👨‍💻',
        message: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isCurrentUser: true
      }

      setMessages([...messages, newMsg])
      setNewMessage('')
      await new Promise(resolve => setTimeout(resolve, 300))
    } catch (error) {
      alert('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleRoomSwitch = (roomId) => {
    setSelectedRoomId(roomId)
    setMessages([])
    setDropdownOpen(false)
  }

  const currentRoom = joinedRooms.find(r => r.id === selectedRoomId)

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar - Members */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-bold text-lg text-gray-900">{roomData.name}</h2>
          <p className="text-xs text-gray-500 mt-1">Code: {roomData.roomCode}</p>
          <span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-bold ${
            roomData.isPrivate ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
          }`}>
            {roomData.isPrivate ? '🔒 Private' : '🌐 Public'}
          </span>
        </div>

        {/* Members List */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Members ({roomData.members.length})</h3>
          <div className="space-y-2">
            {roomData.members.map(member => (
              <div key={member.id} className="flex items-center p-2 rounded hover:bg-gray-100 cursor-pointer">
                <span className="text-2xl mr-2">{member.avatar}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{member.name}</p>
                  <div className="flex items-center mt-1">
                    <span className={`w-2 h-2 rounded-full ${
                      member.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></span>
                    <span className="text-xs text-gray-500 ml-1">
                      {member.status === 'online' ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Room Actions */}
        <div className="p-4 border-t border-gray-200 space-y-2">
          <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition">
            📎 Share File
          </button>
          <button className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold text-sm transition">
            ⚙️ Settings
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header with Room Dropdown */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full flex items-center justify-between px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              <span className="font-semibold text-gray-900">{currentRoom?.name || roomData.name}</span>
              <span className={`text-xs transition transform ${dropdownOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-full min-w-96 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                <div className="p-3 border-b border-gray-200">
                  <h3 className="font-bold text-gray-900 text-sm">Your Rooms ({joinedRooms.length})</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {joinedRooms.map(room => (
                    <button
                      key={room.id}
                      onClick={() => handleRoomSwitch(room.id)}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition border-b border-gray-100 last:border-b-0 ${
                        selectedRoomId === room.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className={`font-semibold truncate ${
                              selectedRoomId === room.id ? 'text-blue-600' : 'text-gray-900'
                            }`}>
                              {room.name}
                            </p>
                            <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                              room.isPrivate
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {room.isPrivate ? '🔒' : '🌐'}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1 truncate">
                            {room.lastMessage}
                          </p>
                        </div>
                        {room.unreadCount > 0 && (
                          <span className="ml-2 flex-shrink-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-full">
                            {room.unreadCount}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="p-3 border-t border-gray-200">
                  <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition">
                    ✏️ New Direct Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-gray-200 flex">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 px-4 py-3 font-semibold transition ${
              activeTab === 'chat'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            💬 Chat
          </button>
          <button
            onClick={() => setActiveTab('snippets')}
            className={`flex-1 px-4 py-3 font-semibold transition ${
              activeTab === 'snippets'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📝 Snippets
          </button>
          <button
            onClick={() => setActiveTab('tasks')}
            className={`flex-1 px-4 py-3 font-semibold transition ${
              activeTab === 'tasks'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            ✅ Tasks
          </button>
          <button
            onClick={() => setActiveTab('files')}
            className={`flex-1 px-4 py-3 font-semibold transition ${
              activeTab === 'files'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📁 Files
          </button>
        </div>

        {/* Chat Content */}
        {activeTab === 'chat' && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <p className="text-3xl mb-2">💬</p>
                    <p className="text-gray-600">No messages yet. Start the conversation!</p>
                  </div>
                </div>
              ) : (
                messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-md ${msg.isCurrentUser ? 'flex-row-reverse' : ''}`}>
                      <span className="text-2xl flex-shrink-0">{msg.avatar}</span>
                      <div>
                        <div className={`px-4 py-2 rounded-lg ${
                          msg.isCurrentUser
                            ? 'bg-blue-600 text-white rounded-br-none'
                            : 'bg-gray-200 text-gray-900 rounded-bl-none'
                        }`}>
                          <p className="text-sm font-semibold mb-1">{msg.userName}</p>
                          <p className="text-sm">{msg.message}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 px-2">
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  disabled={loading}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={loading || !newMessage.trim()}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? '⏳' : '✈️'}
                </button>
              </div>
            </div>
          </>
        )}

        {/* Snippets Tab */}
        {activeTab === 'snippets' && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl mb-2">📝</p>
              <p className="text-gray-600">Snippets feature coming soon!</p>
              <p className="text-sm text-gray-500 mt-2">Share code snippets with syntax highlighting</p>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl mb-2">✅</p>
              <p className="text-gray-600">Tasks feature coming soon!</p>
              <p className="text-sm text-gray-500 mt-2">Create and manage tasks with your team</p>
            </div>
          </div>
        )}

        {/* Files Tab */}
        {activeTab === 'files' && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl mb-2">📁</p>
              <p className="text-gray-600">Files feature coming soon!</p>
              <p className="text-sm text-gray-500 mt-2">Upload and share files with your team</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}