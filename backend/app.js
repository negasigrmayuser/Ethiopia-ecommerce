import express from "express"
import requestLogger from "./middleware/requestLogger.js";
import productsRouter from "./router/productsRouter.js"
import { errorMiddlleware, notFound } from "./middleware/errorMiddleware1.js";
import cors from "cors"
import authRouter from "./router/authRouter.js"
import adminRouter from "./router/adminRouter.js"
import customerRouter from "./router/customerRouter.js"
import path from "path";
import cookieParser from "cookie-parser";



const app=express()


// Allow requests from our React frontend wit its cookies
app.use(cors({
  origin: process.env.CLIENT_URL,
  //origin: "http://localhost:5173",
  credentials:true
}))



// Built-in middleware
app.use(express.json());

// 3. Read incoming cookies
app.use(cookieParser());



// Custom middleware
app.use(requestLogger)

// Test endpoint
app.get("/",(req,res)=>{
  res.status(200).json({
    message: "Welcome to NegaStore API",
    status: "Server is running"
  });   
})

   //image
app.use("/uploads", express.static(path.resolve("uploads")));

 // user routes
app.use("/api/auth",authRouter)
 //admin route
app.use("/api/admin",adminRouter)
   //custemer route
app.use("/api/customer", customerRouter);
// Product routes
app.use("/api/products",productsRouter)

// 404 middleware
app.use(notFound)

// Global error middleware (must be last)
app.use(errorMiddlleware)

export default app;



