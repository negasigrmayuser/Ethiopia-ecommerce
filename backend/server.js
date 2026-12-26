
import "dotenv/config";
import connectDB from "./config/db.js"
import app from "./app.js"

//dotenv.config()

const PORT = process.env.PORT || 3000;
   // Start the server after connecting to MongoDB
     
const startServer= async()=>{
    try {
        await connectDB()

        app.listen(PORT,"0.0.0.0",()=>{
            console.log(`server running on the http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error("Server startup failed:", error.message);
         process.exit(1);
    }
   
}

startServer()

























