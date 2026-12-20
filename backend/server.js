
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
























// import express from "express";
// import connectDB from "./config/db.js";
// import dotenv from "dotenv"
// dotenv.config();

// const app = express();
// app.use(express.json());

// // Start the server after connecting to MongoDB

// const startServer=async()=>{
//     try {
//         await connectDB();
//         app.listen(process.env.PORT || 3000, () => {
//             console.log(
//                 `Server running on port http://localhost:${process.env.PORT || 3000}`
//             );
//         }); 
//     } catch (error) {
//        console.error("Server startup failed:", error.message);
//         process.exit(1);
//     }
// }
// startServer();


      //put patch
//app.put("/api/products/:id",(req,res)=>{
//     const id =Number(req.params.id)
//     const product=products.find(item=>item.id===id)
//     if(!product){
//       return res.json({message:"products not found"})
//     }
   
//        product.name=req.body.name,
//        product.price=req.body.price
   

//     res.json({message:"product is update",product:products[product]})
// })


// app.patch("/api/products/:id",(req,res)=>{
//     const id =Number(req.params.id)

//     const product=products.find(item=>item.id===id)

//     if(!product){
//       return res.json({message:"products not found"})
//     }

//      if(product.name !==undefined){
//          product.name =req.body.name
//      }
//      if(product.price !==undefined){
//         product.price=req.body.price
//      }
      
       
   

//     res.json({message:"product is update",product:product})
// })










        //work with error
// import express from "express";
// import validateProduct from "./middleware/productValidation.js";
// import checkAuth from "./middleware/authMiddleware.js";
// import requestLogger from "./middleware/requestLogger.js";
// import { errorHanle, notfound } from "./middleware/errorHandelr.js";
// import products from "./data/products.js";


// const app = express();
// app.use(express.json());

// // 2. Application-level middleware
// app.use(requestLogger);

// app.get("/api/products",(req,res)=>{
//     res.status(200).json({products})
    
// })

// app.get("/api/products/:id",(req,res,next)=>{
//     const id=Number(req.params.id)
//     const prodcut=products.find(item=>item.id===id)

//     if(!prodcut){
//         const error=new Error("product not found")
//         error.status=404;
//         return next(error)
//     }
//      res.status(200).json({
//         prodcut
//     });
    
// })


// app.post("/api/products",checkAuth,validateProduct,(req,res,)=>{
//     const newProducts={
//         id:products.length + 1,
//         name:req.body.name,
//         price:req.body.price,
//         category:req.body.category
//     }

//     products.push(newProducts)

//     res.json({message:"prodcut add sucssfull",product:newProducts})

    
// })

// // 3. Handle unknown routes
// app.use(notfound)

// // 4. Centralized error handler (must be last)
// app.use(errorHanle);

// const port=3000;
// app.listen(port, () => {
//     console.log(`Server running on port http://localhost:${port}`);
// });























// import express from "express";

// const app = express();

// app.use(express.json());
// app.use(requestLogger);

// // Request Logger Middleware
// function requestLogger(req, res, next) {
//     console.log(
//         `${new Date().toLocaleString()} - ${req.method} ${req.url}`
//     );

//     next();
// }

// // Authentication Middleware
// const checklogin = (req, res, next) => {
//     const isLoggin = true;

//     if (!isLoggin) {
//         return res.status(401).json({
//             message: "Please login first"
//         });
//     }

//     next();
// };

// // Validation Middleware
// function validateProduct(req, res, next) {
//     const {name,price,category}=req.body
//     if(!name || typeof name !=="string"){
//         return res.status(400).json({
//             message: "Valid name is required"
//         });
//     }
//     if(typeof price !== "number" || price <= 0) {
//         return res.status(400).json({
//             message: "Price must be a positive number"
//         });
//     }
//     if (!category || typeof category !== "string") {
//         return res.status(400).json({
//             message: "Valid category is required"
//         });
//     }
//     next();
// }

// // Products
// const products = [
//     { id: 1, name: "Laptop", price: 30000, category: "Electronics" },
//     { id: 2, name: "Phone", price: 15000, category: "Electronics" },
//     { id: 3, name: "Shoes", price: 2500, category: "Fashion" }
// ];

// // GET all products
// app.get("/api/products", (req, res) => {
//     res.json(products);
// });

// // GET product by ID
// app.get("/api/products/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const product = products.find(item => item.id === id);

//     if (!product) {
//         return res.status(404).json({
//             message: "Product not found"
//         });
//     }

//     res.json({
//         message: `Product with id ${id}`,
//         product
//     });
// });

// // POST new product
// app.post(
//     "/api/products",
//     checklogin,
//     validateProduct,
//     (req, res) => {

//         const newProduct = {
//             id:products.length+1,
//             name: req.body.name,
//             price: req.body.price,
//             category: req.body.category
//         };

//         products.push(newProduct);

//         res.status(201).json({
//             message: "Product created successfully",
//             product: newProduct
//         });
//     }
// );
// // Error handler
// app.use((err, req, res, next) => {
//     console.error(err);

//     res.status(500).json({
//         message: "Internal server error"
//     });
// });

// const port = 3000;

// app.listen(port, () => {
//     console.log(`Express server at http://localhost:${port}`);
// });
















// import express from"express"

// const app=express()

// app.use(express.json());
// app.use(requestLogger)



// function requestLogger(req,res,next){
//     console.log(`${new Date().toLocaleString()}-${req.method} ${req.url}`);
    
//     next()
// }

// const checklogin=(req,res,next)=>{
//    const isLoggin=true

//     if(!isLoggin){
//       return  res.json({message:"logine please"})
//     }
//     next()
// }

// function validateProduct(req, res, next) {
//     const { name, price, category } = req.body;

//     if (!name || typeof name !== "string") {
//         return res.status(400).json({
//             message: "Valid product name is required"
//         });
//     }

//     if (typeof price !== "number" || price <= 0) {
//         return res.status(400).json({
//             message: "Price must be a positive number"
//         });
//     }

//     if (!category || typeof category !== "string") {
//         return res.status(400).json({
//             message: "Valid category is required"
//         });
//     }

//     next();
// }
// // 1. Middleware

// const products = [
//     { id: 1, name: "Laptop", price: 30000, category: "Electronics" },
//     { id: 2, name: "Phone", price: 15000, category: "Electronics" },
//     { id: 3, name: "Shoes", price: 2500, category: "Fashion" }
// ];

// app.get("/api/products",(req, res) => {
//     res.json(products);
// });

// app.get("/api/products/:id",(req,res)=>{
//     const id=Number(req.params.id)
//     const product=products.find(item=>item.id===id)

//     if(!product){
//       return res.json({Message:"Products not found"})
       
//     }
//     res.json({message:`product with id ${id}`,product:product})
// })

// app.post("/api/products", checklogin,validateProduct,
//     (req, res) => {
//         const newProducts={
//             id:products.length +1,
//             name:req.body.name,
//             price: req.body.price,
//             category: req.body.category
//         }

//         products.push(newProducts)
//         res.status(201).json({
//             message: "Product data is valid",
//             product: newProducts
//         });
//     }
// );


// const port =3000;
// app.listen(port,()=>{
//     console.log(`express server at http://localhost:${port}`);
// })



// app.get('/',(req,res)=>{
//   res.send("well come ack");
// })
// app.get('/api/products',(req,res)=>{
//   res.json(products);
// })

// app.get("/api/products/:id",(req,res)=>{
//     const id=Number(req.params.id)
//     const product=products.find(item=>item.id===id)

//     if(!product){
//       return res.json({Message:"Products not found"})
       
//     }
//     res.json({message:`product with id ${id}`,product:product})
// })


// app.post("/api/products", (req, res) => {

//     const newProduct = {
//         id: Date.now(),
//         name: req.body.name,
//         price: req.body.price
//     };

//     products.push(newProduct);

//     res.status(201).json({
//         message: "Product created successfully",
//         product: newProduct
//     });

// });


//      //products update
// app.put("/api/products/:id",(req,res)=>{
//     const id=Number(req.params.id)

//     const updatedProduct=products.findIndex(item=>item.id===id)

//     if(updatedProduct===-1){
//     return res.status(404).json({message:"products not found"})
//     }
//     products[updatedProduct]={
//         id,
//         name:req.body,
//         price:req.price
//     }
//     res.status(201).json({message:"product update succsfull",product:products[updatedProduct]})
// })
 
//     //putch products
// app.patch("/api/products/:id",(req,res)=>{
//     const id=Number(req.params.id)
//     const updateSpecfic=products.find(item=>item.id===id)

//     if(!updateSpecfic){
//     return res.status(404).json({message:"products not found"})
//     }

//     if(req.body.name !==undefined){
//         updateSpecfic.name=req.body.name
//     }
//     if(req.body.price !==undefined){
//          updateSpecfic.price=req.body.price
//     }

//     res.status(201).json({message:"sipecfic update sucssfull",updateSpecfic})
// })

//    //delete products

// app.delete("/api/products/:id",(req,res)=>{

//     const id=Number(req.params.id)
//     const productdelet=products.findIndex(item=>item.id===id)

//     if(productdelet===-1){
//     return res.status(404).json({message:"products not found"})
//     }

//     products.splice(productdelet,1)
//      res.status(200).json({message:`delete products with id ${id} sucssfull`})

    
// })// app.post("/api/products",checklogin,(req, res) => {

//     const newProduct = {
//         id: Date.now(),
//         name: req.body.name,
//         price: req.body.price
//     };

//     products.push(newProduct);

//     res.status(201).json({
//         message: "Product created successfully",
//         product: newProduct
//     });

// });
