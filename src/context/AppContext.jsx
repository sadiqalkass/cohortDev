import { createContext, useContext, useEffect, useState } from "react";
import { createUser, loginUser, logoutUser } from "../lib/actions/user.actions";
import {  createRoomApi, getRoomsApi, joinRoomApi } from "../lib/actions/room.action";


const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const [user, setUser] = useState(localStorage.getItem("user") || null);            
    const [loading, setLoading] = useState(false)
    const [rooms, setRooms] = useState([])

    // Auth functions
    const register = async (name, username, email, password) => {
        const response = await createUser(email, password, username, name)
        setUser(response.newUser)
        localStorage.setItem("user", JSON.stringify(response.newUser));
        return response
    }
    const login = async (email, password) => {
        const response = await loginUser(email, password)
        setUser(response.user)
        localStorage.setItem("user", JSON.stringify(response.user))
        return response
    }
    const logout = async () => {
      localStorage.removeItem('user')
      await logoutUser()
    }
    const joinRoom = async (roomId, userId) => {
      const response = await joinRoomApi(roomId, userId )  
      return response  
    }
    // Data functions
    const createRoom = async (name, description, adminId, maxMembers, isPrivate) => {
      const response = await createRoomApi(name, description, adminId, maxMembers, isPrivate)
      return response
    }
    const getRooms = async () =>{
      const response = await getRoomsApi()
      setRooms(response)
      return response
    }
    return (
    <AppContext.Provider
      value={{register, login, logout, user, createRoom, rooms, getRooms, joinRoom}}
    >
      {!loading && children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);