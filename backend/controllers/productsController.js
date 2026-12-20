
import  { createProduct, deleteProduct, getAllProductById, getAllProducts, replaceProduct, updatedProduct } from "../services/productService.js"


   //helper Function
// const getProductData = async (req) => {

//   const productData = {
//     ...req.body
//   };

//   if (req.files?.length > 0) {

//     const uploadedImages = await Promise.all(
//       req.files.map(async (file, index) => {

//         const result = await uploadToCloudinary(file);

//         return {
//           url: result.secure_url,
//           publicId: result.public_id,
//           isMain: index === 0
//         };

//       })
//     );

//     productData.images = uploadedImages;
//   }

//   return productData;
// };

const getProductData=(req)=>{
  return{
    ...req.body,
    ...(req.file &&{image:`/uploads/${req.file.filename}`})
}
}

   //get products
  //  export const getAllProductsController=async(req,res)=>{
  //   const products=await getAllProducts()
   
  //   if(!products){
  //     throw AppError("products not found",404)
  //   }

  //   res.status(200).json({
  //     message:"all products",
  //     products:products
  //   })
    
  //  }
  export const getAllProductsController=async(req,res)=>{
    try {
      const {search,
             category,
             minPrice,maxPrice,
             sortBy="createdAt",
             order="desc",
             page="1",
             limit="10"}
             =req.query;

    // 1. Validate category
  const allowedSortCategories=[
      "Electronics",
      "Clothing",
      "Shoes",
      "Accessories",
  ];

  if(category && !allowedSortCategories.includes(category)){
  return  res.status(400).json({message:"Invalid product category"})
  }
   
  const min= minPrice===undefined ? undefined:Number(minPrice)
  const max=maxPrice===undefined ?undefined:Number(maxPrice)
  
  if(
    (min !==undefined && (!Number.isFinite(min) || min <0)) ||
    (max !==undefined && (!Number.isFinite(max) || max <0))
  ) {
      return res.status(400).json({
        message: "Prices must be valid non-negative numbers",
      });    
  }

  if(min !==undefined || max !==undefined && min >max){
      return res.status(400).json({
        message: "Minimum price cannot exceed maximum price",
      });    
  }
  
      // 3. Validate sorting
const allowedSortFields=["price","name","createdAt"];
  
 if(!allowedSortFields.includes(sortBy)){
      return res.status(400).json({
        message: "Invalid sort field",
      });  
 }

 if(!["asc","desc"].includes(order)){
      return res.status(400).json({
        message: "Order must be asc or desc",
      });  
 }

    // 4. Validate pagination
  const pageNumber=Number(page);
  const limitNumber=Number(limit)

  if(!Number.isSafeInteger(pageNumber) || 
     !Number.isSafeInteger(limitNumber) ||
     pageNumber <1 ||
     limitNumber <1 ||
    limitNumber >100){
      return res.status(400).json({
        message: "Page must be positive and limit must be between 1 and 100",
      }); 
    }
     // 5. Call service
    const result=await getAllProducts({
      search:search?.trim(),
      category,
      minPrice:min,
      maxPrice:max,
      sortBy,order,
      page:pageNumber,
      limit:limitNumber,
    })

        // 6. Send response
    res.status(200).json({
      message: "Products retrieved successfully",
      ...result,
    });
    } catch (error) {
    res.status(500).json({
      message:error.message,
    });     
    }
  }

  //to get poroducts by Id 
export const getProductByIdController=async(req,res)=>{
    const product=await getAllProductById(req.params.id)
    res.status(200).json({success:true,product}) 
}
     //to create products

export const createProductController=async(req,res)=>{
   
     
     const newProduct= await createProduct(getProductData(req));
     
     res.status(201).json({message:"prodcut add succfull",newProduct})  
}
    //replace products
export const replaceProductController=async(req,res)=>{
    const product=await replaceProduct(req.params.id,getProductData(req)) 
    res.status(200).json({message:"products updated succsfull",product})
    
}
   //update products
export const updatedProductController=async(req,res)=>{
    const product=await updatedProduct(req.params.id,getProductData(req)) 
    res.status(200).json({message:"products updated succsfull",product})
    
}
      //delete products


export const deletedProductController=async(req,res,next)=>{
  
   const product=await deleteProduct(req.params.id)
    res.status(200).json({message:"products deleted succsfull"})

    return product
}




 
       //delete product using try and chtch 
// export const deletedProductController=async(req,res,next)=>{
  
//  try {
//     const product=await deleteProduct(req.params.id)

//     if(!product){
//      const error=new Error("product to delete not found")
//      error.statusCode=404;
//     return next(error)
//     }
//     res.status(200).json({message:"products deleted succsfull"})

//   } catch (error){
//     next(error)
//   } 
// }




        //search filter and also pagintion
// export const getAllProductsController = async (req, res) => {
//   try {
//     // Get query parameters from the URL
//     const {
//       search,
//       category,
//       minPrice,
//       maxPrice,
//       sort = "createdAt",
//       order = "desc",
//       page = "1",
//       limit = "10",
//     } = req.query;

//     // 3. Validate price values
//     if (
//       (minPrice !== undefined &&
//         (!Number.isFinite(Number(minPrice)) ||
//           Number(minPrice) < 0)) ||
//       (maxPrice !== undefined &&
//         (!Number.isFinite(Number(maxPrice)) ||
//           Number(maxPrice) < 0))
//     ) {
//       return res.status(400).json({
//         message: "Prices must be valid non-negative numbers",
//       });
//     }

//     if (
//       minPrice !== undefined &&
//       maxPrice !== undefined &&
//       Number(minPrice) > Number(maxPrice)
//     ) {
//       return res.status(400).json({
//         message: "Minimum price cannot exceed maximum price",
//       });
//     }

//     // 4. Build the filter
//     const filter = {};

//     if (search && search.trim()) {
//       filter.name = {
//         $regex: escapeRegex(search.trim()),
//         $options: "i",
//       };
//     }

//     if (category) {
//       filter.category = category;
//     }

//     if (minPrice !== undefined || maxPrice !== undefined) {
//       filter.price = {};

//       if (minPrice !== undefined) {
//         filter.price.$gte = Number(minPrice);
//       }

//       if (maxPrice !== undefined) {
//         filter.price.$lte = Number(maxPrice);
//       }
//     }

//     // 5. Validate sorting
//     const allowedSortFields = ["price", "name", "createdAt"];

//     if (!allowedSortFields.includes(sort)) {
//       return res.status(400).json({
//         message: "Invalid sort field",
//       });
//     }

//     if (!["asc", "desc"].includes(order)) {
//       return res.status(400).json({
//         message: "Order must be asc or desc",
//       });
//     }

//     const sortOrder = order === "asc" ? 1 : -1;

//     // 6. Validate pagination
//     const pageNumber = Number(page);
//     const limitNumber = Number(limit);

//     if (
//       !Number.isSafeInteger(pageNumber) ||
//       !Number.isSafeInteger(limitNumber) ||
//       pageNumber < 1 ||
//       limitNumber < 1 ||
//       limitNumber > 100
//     ) {
//       return res.status(400).json({
//         message: "Page must be positive and limit must be between 1 and 100",
//       });
//     }

//     const skip = (pageNumber - 1) * limitNumber;

//     // 7. Query MongoDB
//     const [products, totalProducts] = await Promise.all([
//       Product.find(filter)
//         .sort({ [sort]: sortOrder })
//         .skip(skip)
//         .limit(limitNumber),

//       Product.countDocuments(filter),
//     ]);

//     // 8. Send response
//     return res.status(200).json({
//       message: "Products retrieved successfully",
//       totalProducts,
//       currentPage: pageNumber,
//       totalPages: Math.ceil(totalProducts / limitNumber),
//       products,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: error.message,
//     });
//   }
// };









// export const getProductById=async(req,res)=>{
//   try {
//   const product=await Prodcut.findById(req.params.id)

//   if(!product){
//     res.status(404).json({message:"product not found"})
//   }

//   res.status(200).json({message:product})

//   } catch (error) {
//     console.error(error.message)
//     res.status(400).json({message:"Invalid product Id"})   
//   }

// }


// export const updateProduct=async(req,res)=>{
//   try {
//     const updateProduct=await Prodcut.findByIdAndUpdate(req.params.id,req.body,
//       {
//         new:true,
//         runValidators:true
//       }
//     )
    
//     if(!updateProduct){
//      return res.status(404).json({message:"product not found"})
//     }
//   res.status(200).json({message:"updated products succfull",updateProduct})
//   } catch (error) {
//     res.status(400).json({message:error.message})
//   }
// }

// export const deletedProduct=async(req,res)=>{
   
//   try {
//   const deletedProduct=await Prodcut.findByIdAndDelete(req.params.id);

//   if(!deletedProduct) {
//      return res.status(404).json({message:"product not found"})  
//   }
//   res.status(200).json({message:"product deleted succssfull",deletedProduct})   

//   } catch (error) {
//     res.status(400).json({message:"Invalid product Id"})
//   }

// }

// export const getProductById=async(req,res)=>{
//   try {
   
//     const prodcut=await Prodcut.findById(req.params.id)

//       if (!prodcut) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     res.status(201).json({message:prodcut})
//   } catch (error) {
//     console.error(error.message)
//     res.status(400).json({message:"Invalid product Id"})
    
//   }
// }





// import Prodcut from "../models/Product.js"

// export const createProduct=async (req,res)=>{
//     try {
//      const newProduct=await Prodcut.create(req.body) 
     
//      res.status(201).json({
//       message: "Product created successfully",
//       product: newProduct,        
//      })
//     } catch (error) {
//     res.status(400).json({
//       message: error.message,
//     });        
//     }
// }

// export const getProducts= async (req,res)=>{
//    try {
//     const allProducts=await Prodcut.find();

//      res.status(200).json({
//       message: "all products :-",
//       product: allProducts,        
//      })    
//    } catch (error) {
//     res.status(400).json({
//         message:error.message
//     })
//    }
// }
























// // import { createProduct, deleteProduct , getAllProducts, getProdutById,updatedProducts,updataProductByspecfic} from "../services/productService.js"


// //      //get All products
// // export const getAllProductsController=(req,res)=>{
// //     const prodcut=getAllProducts()
    
// //     if(!prodcut){
// //     res.status(404).json({message:"all products not found"})

// //     }
// //     res.status(200).json({message:"all products",prodcuts:prodcut})
// // }

// //           // get specfics
// // export const getProductsIdController=(req,res)=>{
// //     const id=Number(req.params.id)
// //     const prodcut=getProdutById(id)
// //     if(!prodcut) {
// //       res.status(404).json({message:"product not found"}) 
// //     }

// //         res.status(200).json({message:"product",prodcuts:prodcut})

// // }

// //     //create products

// // export const createProductsController=(req,res)=>{
// //     const newProducts=createProduct(req.body)

// //     if(!newProducts){
// //       res.status(202).json({message:" products not add"})
// //     }
// //     res.status(201).json({message:" products create sucssfull!",product:newProducts})

// // }
   
// //       //update products

// // export const updateProductsController=(req,res)=>{
// //     const id=Number(req.params.id)
// //     const updateProdcut=updatedProducts(id,req.body)
  
// //     if(!updateProdcut){
// //     res.status(404).json({message:" products not update"})

// //     }
// //     res.status(200).json({message:"product update succsfull",prodcuts:updateProdcut})
// // }



// //     //update product by specfice

// // export const updateByspecficController=(req,res)=>{

// //     const updateSpecfic=updataProductByspecfic(id,req.body)
// //      if(!updateSpecfic){

// //     res.status(404).json({message:" products not specfical update"})

// //     }
// //     res.status(200).json({message:"product update specfical succsfull",prodcuts:updateSpecfic})
// // }

// //          //delete products

// // export const deleteProductsController=(req,res)=>{
// //     const id =Number(req.params.id)
// //     const deleted=deleteProduct(id)

// //     if(!deleted){
// //         res.status(404).json({message:"products not found"})
// //     }
// //     res.status(200).json({message:"products deleted"})

    
// // }
