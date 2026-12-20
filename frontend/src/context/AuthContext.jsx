import { createContext, useEffect, useState } from "react";
import { getCurrentUser, loginUser } from "../services/authService";

const AuthContext =createContext();

export const AuthProvider=({children})=>{
     const [user,setUser]=useState(null)
     const [loading,setLoading]=useState(true)
     const isAuthenticated=Boolean(user)

    //login function
const login=async(userData)=>{
    const data=await loginUser(userData);
    setUser(data.user);
    return data;
}

    useEffect(()=>{
    const checkAuth =async()=>{
         try {
           const data=await getCurrentUser()
           setUser(data.user)
         } catch (error) {
            setUser(null)
         } finally{
            setLoading(false)
         }
    }

     checkAuth();
    },[])

    // Temporary testing
console.log("Current user:", user);
    return (
        <AuthContext.Provider value={{user,
                                      setUser,
                                      loading,
                                      setLoading,
                                      isAuthenticated,
                                      login}}>
            {children}
        </AuthContext.Provider>
    )
}



export default AuthContext