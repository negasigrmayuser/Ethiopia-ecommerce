import User from "../models/User.js"
import AppError from "../utils/AppError.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs" 

// Create JWT access token
const createAccessToken=(userId)=>{
    if(!process.env.JWT_SECRET){
      throw new AppError("JWT_SECRET to configer",400)
    }
    return(
      jwt.sign({id:userId.toString()},process.env.JWT_SECRET,{expiresIn:"1d"})
    )
}

// Return safe user information
const getSafeUser=(user)=>{
  return{
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
      
  }
}

// Register user
export const registerUser=async({name,email,password})=>{



          // check have all
      if(!name || !email || !password){
         throw new AppError("must have name,email,password",400)
      }

      if(typeof email !=="string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
         throw new AppError("email is required",400)
      }
    
      if(typeof name !=="string" ||name.trim().length <2){
         throw new AppError("Invalid name",400)
      }
    
      if(typeof password !=="string" ||password.length<8){
             throw new AppError("password must be atleast 8",400)
      }    
       //trim email
      const normalizedEmail=email.trim().toLocaleLowerCase()
      
     // check email if it exist
    const existUser=await User.findOne({
      email:normalizedEmail
    })
    
    if(existUser){
     throw new AppError("email already registered",409)
    }
      //hash password
    const hashedpassword=await bcrypt.hash(password,12)

    const user=await User.create({
      name:name.trim(),
      email:normalizedEmail,
      password:hashedpassword
    })
    
    return getSafeUser(user)
}
        // Login user

export const loginUser=async({email,password})=>{

      if(!email || !password){
         throw new AppError("must have email,password",400)
      }

      if(typeof email !=="string" || typeof password !=="string"){
         throw new AppError("Invalid password and email",400)
        }

      if(password.length <8){
        throw new AppError("password must be atleast 8")
      } 
  
    const normalizedEmail=email.trim().toLocaleLowerCase()
    
    //find user from moongdb
    const user=await User.findOne({
      email:normalizedEmail
    }).select("+password")

    if(!user){
     throw new AppError("Invalid password or email",400)
    }

   //check password is correct
  const isPasswordCorrect=await bcrypt.compare(password,user.password)

  if(!isPasswordCorrect){
   throw new AppError("Invalid password or email",400)    
  }
   
  // generate Token
  //const token=jwt.sign({id:user._id.toString()},process.env.JWT_SECRET,{expiresIn:"1d"})
  const token=createAccessToken(user._id);

  return {
     user:getSafeUser(user),
     token
  }
}










// import jwt from "jsonwebtoken"
// import User from "../models/User.js"
// import AppError from "../utils/AppError.js"
// import bcrypt from "bcryptjs"


// // 1. Create an access token
// const createAccessToken=(userId)=>{
//     if(!process.env.JWT_SECRET){
//         throw new AppError("JWT_SECRET is not configured")
//     }
//     return(
//     jwt.sign({id:userId.toSting()},process.env.JWT_SECRET,{expiresIn:"1d"})
//     )
// }

// // 2. Register a new user

// export const registerUser=async({name,email,password})=>{
//     const normalizedEmail=email.trim().toLowerCase()

//       if(!name || !email ||!password){
//         throw new AppError("name,email and password is required",400)
//       }
    
//       if(typeof email !=="string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
//          throw new AppError("email is required",400)
//       }
    
//       if(typeof name !=="string" ||name.trim().length <2){
//          throw new AppError("Invalid name",400)
//       }
    
//       if(typeof password !=="string" ||password.length<8){
//              throw new AppError("password must be atleast 8",400)
//       }
      
//   const existUser=await User.findOne({
//     email:normalizedEmail
//   })

//   if(existUser){
//     throw new AppError("Email already registered", 409);
//   }
  
//  const hashedpassword=await bcrypt.hash(password,12)
  
//  // Create the user
//   // I Do not accept role from public registration
//   const newUser=await User.create({
//     name:name.trim(),
//     email:normalizedEmail,
//     password:hashedpassword
//   })

//   return{
//     id:newUser._id,
//     name:newUser.name,
//     email:newUser.email,
//     role:newUser.role
//   }
// }
    
// export const loginUser=async({email,password})=>{
    

//    if(!email||!password){
//   throw new AppError("Email and password are required", 400);
//    }

//    if(typeof email !=="string" || typeof password !=="string"){
//       throw new Error("Invalid password and email",400)
//    }

//    if(password.length <8){
//      throw new Error("password must be atleast 8")
//    }    
   
//    const normalizedEmail=email.trim().toLowerCase()

//    // 4. Find user and explicitly include password
//    const user=await User.findOne({
//     email:normalizedEmail
//    }).select("+password")

//    if(!user){
//      throw new Error("Invalid email or password",400)
//    }  

//    // 6. Compare submitted password with stored hash
//  const isPasswordCorrect=await bcrypt.compare(password,user.password)
 
//      if(!isPasswordCorrect){
//       throw new AppError("Invalid email or password",401)
//     }

//     //create access token
//     const token=jwt.sign({id:user._id.toString()},process.env.JWT_SECRET,{expiresIn:"1d"})
//     // const token=createAccessToken(user._id)
//    return{
//       id:user._id,
//       token:token,
//       name:user.name,
//       email:user.email,
//       role:user.role,
//    }
// }

