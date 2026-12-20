import { loginUser, registerUser } from "../services/authService.js"


    //Register
export const register=async(req,res)=>{
  const newuser=await registerUser({
    name:req.body.name,
    email:req.body.email,
    password:req.body.password
  })
  
  res.status(201).json({
    success:true,
    message:"register succsufull",
    data:newuser
  })
}


// export const login=async(req,res,next)=>{
//   const user=await loginUser({
//     email:req.body.email,
//     password:req.body.password
//   })
 
//   res.status(200).json({
//     success:true,
//     message:"login succsufull",
//    user:user
//   })
// }


export const login=async(req,res,next)=>{
   
   const result =await loginUser({
    email:req.body.email,
    password:req.body.password
  })
  const user=result.user;
  const token=result.token;


res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/"
});


  res.status(200).json({
    success:true,
    message:"login succsufull",
    user:user,
   
  })
}

export const getMe=(req,res,next)=>{
  res.status(200).json({
    message:"Profile retrieved successfully",
    user:req.user
  })
}


export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/"
  });

  res.status(200).json({
    success: true,
    message: "Logout successful"
  });
};



















// import { loginUser, registerUser } from "../services/authService.js";

// export const register=async(req,res)=>{
//      const newUser=await registerUser({
//       name:req.body.name,
//       email:req.body.email,
//       password:req.body.password
//      })
//   res.status(201).json({
//      success: true,
//     message:"user registretion succusefull",
//     newuser:newUser
//   })
// }

// export const login=async(req,res)=>{
//    const user=await loginUser({
//     email:req.body.email,
//     password:req.body.password
//    })

//   res.status(200).json({
//     success: true,
//     message: "Login successful",
//     data:user
//   });
// }


// export const getMe=async(req,res,next)=>{
//   res.status(200).json({
//     success:true,
//     message:"Profile retrieved successfully",
//     data:req.user
//   })
// }































// import User from "../models/User.js";
// import AppError from "../utils/AppError.js";
// import bcrypt from "bcryptjs"

// export const register=async(req,res)=>{
//     // 1. Get information from request body

//      const {name,email,password}=req.body
//       // 2. Check required fields
//      if(!name || !email || !password){
//         throw new AppError("Name,email and password is required",400)
//      }
//       //validate name
//     if(typeof name !=="string" || name.trim().length<2){
//         throw new AppError("Invalid name",400)
//     }

   
//   if (
//     typeof email !== "string" ||
//     !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
//   ) {
//     throw new AppError("Invalid email address", 400);
//   }

//   // validete passwoerd
//   if(typeof password !=="string" || password.length <8){
//     throw new AppError("passwoerd must be atlest 8 caracter",400)
//   }
//    // 6. Check whether email already exists
//   const existUser=await User.findOne({
//     email:email.trim().toLocaleLowerCase
//   })

//   if(existUser){
//     throw new AppError("email already registered")
//   }

//    // 7. Hash password

//    const hashedpassword=await bcrypt.hash(password,12)

//    // 8. Create user in MongoDB
//   try {
//     const user=await User.create({
//       name:name.trim(),
//       email:email.trim().toLocaleLowerCase(),
//       password:hashedpassword
//     })

//     const safeUser=user.toObject();
//     delete safeUser.password;
  
//     res.status(201).json({
//       success:true,
//       message:"User registered successfully",
//       data:safeUser
//     })

//   } catch (error) {
//      // Handle duplicate email database error
//     if(error.code===11000){
//       throw new AppError(
//         "Email already registered",
//         409
//       );     
//     }
//     throw error;
//   }

// }

// export const login=async(req,res)=>{
//   const {email,password}=req.body

//   if(!email || !password){
//   throw new AppError("email and password are required",400)
//   }

//   if(typeof email !=="string" || typeof password !=="string"){
//       throw new AppError("In Vaild cridential",400)
//   }

//   // 4. Find user and explicitly include password
//   const user=await User.findOne({
//     email:email.trim().toLocaleLowerCase()
//   }).select("+password")

//     if(!user){
//       throw new AppError("Invalid email or password",401)
//     }

//       // 6. Compare submitted password with stored hash

//     const isPasswordCorrect=await bcrypt.compare(password,user.password)

//     if(!isPasswordCorrect){
//       throw new AppError("Invalid email or password",401)
//     }
//     // 8. Remove password before sending response
//   const safeUser=user.toObject()
//   delete safeUser.password
   
//   // 9. Send successful response
//  res.status(200).json({
//   success:true,
//   message:"login sucssufull",
//   data:safeUser
//  })

// }

