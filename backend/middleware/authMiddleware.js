import jwt from "jsonwebtoken"
import AppError from "../utils/AppError.js";
import User from "../models/User.js";

export const protect=async(req,res,next)=>{

    // First check cookie, then Bearer token
    const authHeader=req.headers.authorization

    //const token=authHeader.split(" ")[1]
    //const token=req.cookies?.token 


    const token=req.cookies?.token||
       (authHeader?.startsWith("Bearer ")
       ? authHeader.split(" ")[1] :null
        );

  
    
    if(!token){
        throw new AppError("you are not login",401)        
    }

    //verfiy token
    let decoded
    try {
        decoded=jwt.verify(token,process.env.JWT_SECRET)      
    } catch (error) {
        if(error.name==="JsonWebTokenError" || error.name==="TokenExpiredError"){
            throw new AppError("token Invalid or expaired",401)
        }
        throw error
    }

    const user=await User.findById(decoded.id)

    if(!user){
     throw new AppError("user not stay long",401)
    }

      
     // Attach the logged-in user to the request
    req.user=user; 

    next() 
}

// Check user's role
export const restrictTo=(...allowedRoles)=>{
    return(req,res,next)=>{
        if(!req.user||!allowedRoles.includes(req.user.role)){
            throw new AppError("You do not have permission to perform this action",403)
        }
         next();
    }
   
}
















