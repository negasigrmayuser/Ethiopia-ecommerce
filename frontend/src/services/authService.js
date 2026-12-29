import api from "./api"
   // to register
export const registerUser=async(userData)=>{
   const response=await api.post("/auth/register",userData)
   return response.data
}
    // to login
export const loginUser=async(userData)=>{
   const response=await api.post("/auth/login",userData)

   return response.data
}
   // to get current user
export const getCurrentUser =async()=>{
   const response=await api.get("/auth/me")

   return response.data
}
 // to logoutCurrent user
export const logOutUser =async()=>{
   const response=await api.post("/auth/logout")
   return response.data
}

