
import "dotenv/config";
import connectDB from "./config/db.js"
import app from "./app.js"

//dotenv.config()

   // Start the server after connecting to MongoDB
     
const startServer= async()=>{
    try {
        await connectDB()

        app.listen(process.env.PORT || 3000,()=>{
            console.log(`server running on the http://localhost:${process.env.PORT || 3000}`)
        })
    } catch (error) {
        console.error("Server startup failed:", error.message);
         process.exit(1);
    }
   
}

startServer()

























