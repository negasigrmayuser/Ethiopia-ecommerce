import mongoose from "mongoose"
import Product from "../models/Product.js"
import AppError from "../utils/AppError.js"
   
    //get All products

    // 1. Escape special regex characters
   const escapeRegex=(value)=>{
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
   }
      // Validate MongoDB ID
   const validateProductId =(id)=>{
     if(!mongoose.isObjectIdOrHexString(id)){
        throw new AppError("Invalid Products Id",400)
     }
   }

 export const getAllProducts=async(options)=>{
    const {search,
           category,
           minPrice,
           maxPrice,
           sortBy,
           order,
           page,
           limit }=options
    
         // 1. Build MongoDB filter
    const filter={}
 
    if(search && search.trim()){
        filter.name={
            $regex:escapeRegex(search),
            $options:"i",
        }
    }

    //filter by catogery
    if(category){
        filter.category=category;
    }

    //filter by price
    if(minPrice !==undefined && maxPrice !==undefined){
        filter.price={}
     if(minPrice !==undefined){
        filter.price.$gte=minPrice;
     }

     if(maxPrice !==undefined){
        filter.price.$lte=maxPrice;
     }
    }
  
    // 2. Calculate pagination
   const skip=(page -1)*limit;
   
   // 3. Build sorting order

   const sortOptions={
      [sortBy]:order === "asc" ? 1 : -1,
      _id:1,
   };

   // 4. Execute queries

   const [products,totalProducts]=await Promise.all([
    Product.find(filter)
       .sort(sortOptions)
       .skip(skip)
       .limit(limit),

       Product.countDocuments(filter)
   ]);

   return{
     totalProducts,
     currentPage:page,
     totalPages:Math.ceil(totalProducts/ limit),
     products,
   };
 }
    //get products by id
    
export const getAllProductById=async(id)=>{
   
      // Validate MongoDB ID
     validateProductId(id)
    const product= await Product.findById(id)
     
    if(!product){
        throw new AppError("Product in service not found",404)
    }
    return product
}

   //cretare products
export const createProduct=async(productData)=>{
    const newProduct=await Product.create(productData)
      
       if(!newProduct){
        throw new AppError("Product create in service not succsufull",404)
       }

         return newProduct 
}
    // update products
export const replaceProduct=async(id,productData)=>{
           // Validate MongoDB ID
      validateProductId(id);
     const product=await Product.findById(id)

     if(!product){
        throw new AppError("Products not found",404)
     }
     Object.assign(product,productData)

     await product.save()

     return product
}


export const updatedProduct=async(id,productData)=>{
           // Validate MongoDB ID
      validateProductId(id);
     const product=await Product.findByIdAndUpdate(id,{$set:productData},{
        returnDocument: "after",
        runValidators:true
     })

     if(!product){
        throw new AppError("Products not found",404)
     }

     return product
}
    //delete products

export const deleteProduct=async(id)=>{
    // Validate MongoDB ID
     validateProductId(id)
    const prodcut= await Product.findByIdAndDelete(id)
   
    if(!prodcut){
        throw new AppError("product not found to update",404)
    }
    return prodcut
}




// export const createProduct=()=>{
//     const newProducts={
//         id:products.length +1,
//         name:req.body.name,
//         price:req.body.name
//     }
//     return newProducts
// }

    //update products

// export const updatedProducts=(id,productData)=>{
//     const prodcut=products.find(item=>item.id===id)

//     prodcut.name=productData.name,
//     prodcut.price=productData.price
//     return prodcut
// }
//     //update by specfic
    
// export const updataProductByspecfic=(id,productData)=>{
//    const prodcut=products.find(item=>item.id===id)

//    if(!prodcut)return null;
//    if(prodcut.name !==undefined){
//     prodcut.name=productData.name
//    }
//    if(prodcut.price !==undefined){
//     prodcut.price=productData.price
//    }

//    return prodcut
// }


// //delete products

// export const deleteProduct=(id)=>{

//     const prodcut=products.find(item=>item.id===id)

//     if(!prodcut) return null;
//     products.splice(prodcut,1)

//     return prodcut
// }