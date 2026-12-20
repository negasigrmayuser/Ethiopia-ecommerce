import AppError from "../utils/AppError.js";

function notFound(req,res,next) {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
}
const errorMiddlleware=(err,req,res,next)=>{
   let statusCode=err.statusCode || 500;
   let message=err.message||"Internal server error"

 //mongodeDb Duplicate email

 if(err.code===11000){
  statusCode=409;
  message="Email already registerd"
 }

   // Mongoose validation error
  if(err.name==="ValidationError"){
     statusCode = 400;
     message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }
   
    // Invalid MongoDB ObjectId
  if(err.name==="CastError"){
    statusCode=400;
    message="Invalid resource ID"
  }

  if (statusCode >= 500 && process.env.NODE_ENV === "production") {
    message = "Internal server error";
  }

    res.status(statusCode).json({
    success: false,
    message
  });

}

export {errorMiddlleware,notFound}




// import AppError from "../utils/AppError.js";

// function notFound(req,res,next) {
//   next(new AppError(`Route not found: ${req.originalUrl}`, 404));
// }
// const errorMiddlleware=(err,req,res,next)=>{
//    const statusCode=err.statusCode || 500;

//    res.status(statusCode).json({
//     success:false,
//     message:err.message || "Internal server error"
//    })
   
// }

// export {errorMiddlleware,notFound}