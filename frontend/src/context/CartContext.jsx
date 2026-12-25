import { useEffect, useState } from "react";
import { createContext } from "react";


const CartContext=createContext();

export function CartProvider({children}) {

    //const [cartItems,setCartItems]=useState([])
    
    // to get saved products
    const [cartItems,setCartItems]=useState(()=>{
        const saveCart=localStorage.getItem("cart")
        return saveCart ? JSON.parse(saveCart) :[];
    })
     //to get save cart

    useEffect(()=>{
       localStorage.setItem("cart",JSON.stringify(cartItems))
    },[cartItems])

       //add To Cart
   function addToCart(product){
    setCartItems((prviouseItem)=>{
        const existingProducts=prviouseItem.find((item)=>item._id===product._id)
        if(existingProducts){
            return prviouseItem.map((item)=>item._id===product._id
        ? {...item,quantity:item.quantity +1}:item)
        }
        
        return[
            ...prviouseItem,{...product,quantity:1}
        ]

    })
  }

   
   
   // Remove Cart
   function removeFromCart(productId){
    setCartItems((prviouseItem)=>
       prviouseItem.filter((item)=>item._id!=productId)
    )
   }

   //Increase Quantity

   function increaseQuantity(productId) {
     setCartItems((prviouseItem)=>
        prviouseItem.map((item)=>item._id===productId
    ? {...item,quantity:item.quantity +1}:item)
     )
   }

   //Decrease Quantity

   function decreaseQuantity(productId) {
      setCartItems((prviouseItem)=>
        prviouseItem.map((item)=>item._id===productId
    ?{...item, quantity:item.quantity -1}:item
                        )
                        .filter((item)=>item.quantity > 0)
     
      )

   }

      // Calculate total price
    const totalItem=cartItems.reduce((total,item)=>total + item.quantity,0)

      // Calculate total price
    const totalPrice=cartItems.reduce((total,item)=>total + item.price*item.quantity,0)
    return(
        <CartContext.Provider value={{
                                cartItems,
                                addToCart,
                                removeFromCart,
                                increaseQuantity,
                                decreaseQuantity,
                                totalItem,
                                totalPrice}}>
          {children}
        </CartContext.Provider>
    )
}
export default CartContext;





// import { useState } from "react";
// import { createContext } from "react";


// const CartContext=createContext()

// export function CartProvider({children}) {
//     const [cartItems,setCartItems]=useState([])


//        //add To Cart
//    function addToCart(product){
//     setCartItems((prviouseItem)=>{
//         const existingProducts=prviouseItem.find((item)=>item.id===product.id)
//         if(existingProducts){
//             return prviouseItem.map((item)=>item.id===product.id
//         ? {...item,quantity:item.quantity +1}:item)
//         }
        
//         return[
//             ...prviouseItem,{...product,quantity:1}
//         ]

//     })
//    }
   
//    // Remove Cart
//    function removeFromCart(productId){
//     setCartItems((prviouseItem)=>
//        prviouseItem.filter((item)=>item.id!=productId)
//     )
//    }

//    //Increase Quantity

//    function increaseQuantity(productId) {
//      setCartItems((prviouseItem)=>
//         prviouseItem.map((item)=>item.id===productId
//     ? {...item,quantity:item.quantity +1}:item)
//      )
//    }

//    //Decrease Quantity

//    function decreaseQuantity(productId) {
//       setCartItems((prviouseItem)=>
//         prviouseItem.map((item)=>item.id===productId
//     ?{...item, quantity:item.quantity -1}:item
//                         )
//                         .filter((item)=>item.quantity > 0)
     
//       )

//    }

//       // Calculate total price
//     const totalItem=cartItems.reduce((total,item)=>total + item.quantity,0)

//       // Calculate total price
//     const totalPrice=cartItems.reduce((total,item)=>total + item.price*item.quantity,0)
//     return(
//         <CartContext.Provider value={{
//                                 cartItems,
//                                 addToCart,
//                                 removeFromCart,
//                                 increaseQuantity,
//                                 decreaseQuantity,
//                                 totalItem,
//                                 totalPrice}}>
//           {children}
//         </CartContext.Provider>
//     )
// }
// export default CartContext;
