import { ID, Query } from 'appwrite'
import { databases } from '../appwrite'
import { generateRoomCode } from '../../utils'

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const ROOMS_COLLECTION_ID = import.meta.env.VITE_ROOMS_COLLECTION_ID
// Create Room (only the current user can be admin)
export const createRoomApi = async ( name, description, adminId, maxMembers, isPrivate ) => {
  try {
    const data = {
      name,
      description,
      adminId,
      roomCode: generateRoomCode(),
      isPrivate: isPrivate || false,
      maxMembers: parseInt(maxMembers, 10) || 10, // default to 10 if not provided  
      members: [adminId], // default: only admin is a member initially
    }
    const room = await databases.createDocument({
      databasesId: DATABASE_ID,
      collectionId: ROOMS_COLLECTION_ID,
      documentId: ID.unique(),
      data,
    })
    return { success: true, room}
  } catch (error) {
    console.error('Error creating room:', error)
    throw error
  }
}

// Get all rooms (for dashboard or room list)
export const getRoomsApi = async () => {
  try {
    const res = await databases.listDocuments({
        databaseId: DATABASE_ID,
        collectionId: ROOMS_COLLECTION_ID,
        queries: [Query.orderDesc('$createdAt')]
    }
    )
    return res.documents
  } catch (error) {
    console.error('Error fetching rooms:', error)
    throw error
  }
}

// Join Room (only admin can add others)
export const joinRoomApi = async ({ roomId, userId }) => {
  try {
    // Get room document
    const room = await databases.getDocument({
      databaseId: DATABASE_ID,
      collectionId: ROOMS_COLLECTION_ID,
      documentId: roomId
    })

    // Check if room is private
    if (room.isPrivate) {
      throw new Error('❌ This is a private room. Only invited members can join.')
    }

    // Prevent duplicate joins
    if (room.members.includes(userId)) {
      console.log('User already a member of this room')
      return { success: true, message: 'You are already a member of this room', room }
    }

    // Check max members
    if (room.members.length >= room.maxMembers) {
      throw new Error('❌ Room is full. Cannot add more members.')
    }

    // Add user to members array
    const updatedMembers = [...room.members, userId]

    const updatedRoom = await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: ROOMS_COLLECTION_ID,
      documentId: roomId,
      data: {
        members: updatedMembers
      }
    })

    return {
      success: true,
      message: 'Successfully joined room!',
      room: updatedRoom
    }
  } catch (error) {
    console.error('Error joining room:', error)
    throw new Error(error.message || 'Failed to join room')
  }
}

// Get a specific room by ID
export const getRoomByIdApi = async (roomId) => {
  try {
    const room = await databases.getDocument({
        databaseId: DATABASE_ID,
        collectionId: ROOMS_COLLECTION_ID,
        documentId: roomId
    }
    )
    return {success: true, room}
  } catch (error) {
    console.error('Error fetching room:', error)
    throw error
  }
}
