import React from 'react'

// Core Pages
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const CreateRoom = React.lazy(() => import('./views/rooms/CreateRoom'))
const JoinRoom = React.lazy(() => import('./views/rooms/JoinRoom'))
const Roomlists = React.lazy(() => import('./views/rooms/RoomLists'))
const CollRoom = React.lazy(() => import('./views/rooms/Room'))

// Settings/Profile (can add later)
const Profile = React.lazy(() => import('./views/profile/Profile'))
const Settings = React.lazy(() => import('./views/settings/Settings'))

const routes = [
  // Main Routes
  { path: '/', exact: true, name: 'Home'},
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },

  // Room Routes
  { path: '/rooms/create', name: 'Create Room', element: CreateRoom },
  { path: '/rooms/join', name: 'Join Room', element: JoinRoom },
  { path: '/rooms/list', name: 'Room list', element: Roomlists },
  { path: '/rooms/room', name: 'Collaboration Rooms', element: CollRoom },

  // User Routes (add later)
  { path: '/profile', name: 'Profile', element: Profile },
  { path: '/settings', name: 'Settings', element: Settings },
]

export default routes

//{ path: '/', exact: true, name: 'Home' },