import { account, databases } from '../appwrite'
import { ID} from 'appwrite'

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const USER_COLLECTION_ID = import.meta.env.VITE_USERS_COLLECTION_ID

export async function createUser(email, password, username, name) {
  try {
    // Create account in Appwrite Auth
    const userAccount = await account.create({
      userId: ID.unique(),
      email: email,
      password: password,
      name: name, // Use actual name, not username
    })

    // Auto-login user after signup

    await account.createEmailPasswordSession({ email, password })

    // Prepare user data for database
    const data = {
      username,
      email,
      name,
      joinedAt: new Date().toISOString(),
    }

    // Create a user document in your DB for extended data
    const newUser = await databases.createDocument(
      DATABASE_ID,
      USER_COLLECTION_ID,
      userAccount.$id, // Use auth user ID as document ID
      data,
  )
    return { success: true, user: newUser }
  } catch (err) {
    console.error('Create user error:', err)
    throw new Error(err.message || 'Failed to create user')
  }
}

export async function loginUser(email, password) {
  try {
    // Try to delete current session if it exists
    try {
      await account.deleteSession({ sessionId: 'current' })
    } catch (err) {
      // Session doesn't exist, that's fine - continue
      console.log('No active session to delete')
    }

    // Create new session
    const session = await account.createEmailPasswordSession({
      email: email,
      password: password,
    })

    // Get user data
    const user = await account.get()

    return { success: true, user }
  } catch (err) {
    console.error('Login error:', err)
    throw new Error(err.message || 'Failed to login user')
  }
}

export async function logoutUser() {
  try {
    return await account.deleteSession({ sessionId: 'current' })
  } catch (err) {
    onsole.error('Log out error:', err)
    throw new Error(err.message || 'Failed to logout user')
  }
}

export async function getCurrentUser() {
  try {
    return await account.get()
  } catch (err) {
    return null
  }
}
