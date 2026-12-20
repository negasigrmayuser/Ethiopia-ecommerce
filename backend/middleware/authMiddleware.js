import jwt from "jsonwebtoken"
import AppError from "../utils/AppError.js";
import User from "../models/User.js";

export const protect=async(req,res,next)=>{

  console.log("Cookie header:", req.headers.cookie);
  console.log("Parsed cookies:", req.cookies);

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
















// import jwt from "jsonwebtoken"
// import AppError from "../utils/AppError.js"
// import User from "../models/User.js"


// export const protect=async(req,res,next)=>{
//     const authHeader=req.headers.authorization;

//     if(!authHeader || !authHeader.startsWith("Bearer")){
//       throw new AppError("you are not logged in",401)
//     }

//     const token=authHeader.split(" ")[1];

//     if(!token){
//       throw new AppError("you are not loggid in",401)
//     }
//      // verify tokend
//      let decoded;
//     try {
//       decoded= jwt.verify(token,process.env.JWT_SECRET)
     
//     } catch (error) {
//       if(error.name==="JsonWebTokenError" || error==="TokenExpiredError"){
//       throw new AppError("token Invalid or expaired",401)
//       }

//       throw error;
//     }

//     const user=await User.findById(decoded.id)
  
//     if(!user){
//      throw new AppError("user not found long",401)
//     }
   
//     // 6. Attach user to request
    
//     req.user = user;
//    // 7. Continue to the next middleware/controller 
//   next()
   
// }


// export const restrictTo=(...allowedRoles)=>{
//   return (req,res,next)=>{
//      if(!allowedRoles.includes(req.user.role)){
//       throw new AppError("You do not have permission to perform this action",403)
//      }
    
//      //user has a permitution
//      next()
//   }
// }

// export const restrictTo1=(req,res,next)=>{
  
//      if(req.user.role !=="admin"){
//       throw new AppError("You do not have permission to perform this action",403)
//      }

//      //user has a permution
//      next()
// }








