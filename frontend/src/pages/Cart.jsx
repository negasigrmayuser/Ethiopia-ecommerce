
import React, { useContext } from 'react'
import { Link } from 'react-router'
import CartContext from '../context/CartContext'
import CartItem from '../components/CartItem'
import '../style/Cart.css'

const Cart = () => {

    const {
        cartItems,
        totalItem,
        totalPrice
    } = useContext(CartContext)

    return (
        <section className="cart-page">

            {/* Cart Heading */}
            <div className="cart-header">
                <div>
                    <span className="cart-subtitle">
                        NEGA STORE
                    </span>

                    <h1>Shopping Cart</h1>

                    <p>
                        Review your products before checkout.
                    </p>
                </div>

              
            </div>

            {cartItems.length === 0 ? (

                /* Empty Cart */
                <div className="empty-cart">

                    <div className="empty-cart-icon">
                        🛒
                    </div>

                    <h2>Your Cart is Empty</h2>

                    <p>
                        You haven't added any products to your cart yet.
                    </p>

                    <Link
                        to="/products"
                        className="continue-shopping-btn"
                    >
                        Start Shopping
                    </Link>

                </div>

            ) : (

                /* Cart Content */
                <div className="cart-layout">

                    {/* Cart Products */}
                    <div className="cart-products">

                        <h2>Your Products</h2>

                        {cartItems.map((product) => (
                            <CartItem
                                product={product}
                                key={product._id}
                            />
                        ))}

                        <Link
                            to="/products"
                            className="continue-shopping-link"
                        >
                            ← Continue Shopping
                        </Link>

                    </div>

                    {/* Order Summary */}
                    <aside className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Total Items</span>
                            <span>{totalItem}</span>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${Number(totalPrice).toFixed(2)}</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-total">
                            <span>Total</span>
                            <strong>
                                ${Number(totalPrice).toFixed(2)}
                            </strong>
                        </div>

                        <Link
                            to="/products"
                            className="checkout-btn"
                        >
                            Proceed to Checkout
                        </Link>

                        <p className="secure-shopping">
                            🔒 Secure shopping at Nega Store
                        </p>

                    </aside>

                </div>

            )}

        </section>
    )
}

export default Cart



// import React, { useContext } from 'react'
// import { Link } from 'react-router'
// import CartContext from '../context/CartContext'
// import CartItem from '../components/CartItem'
// import '../style/Cart.css'

// const Cart = () => {

//     const {
//         cartItems,
//         totalItem,
//         totalPrice
//     } = useContext(CartContext)

//     return (
//         <section className="cart-page">

//             {/* Cart Heading */}
//             <div className="cart-header">
//                 <div>
//                     <span className="cart-subtitle">
//                         NEGA STORE
//                     </span>

//                     <h1>Shopping Cart</h1>

//                     <p>
//                         Review your products before checkout.
//                     </p>
//                 </div>

              
//             </div>

//             {cartItems.length === 0 ? (

//                 /* Empty Cart */
//                 <div className="empty-cart">

//                     <div className="empty-cart-icon">
//                         🛒
//                     </div>

//                     <h2>Your Cart is Empty</h2>

//                     <p>
//                         You haven't added any products to your cart yet.
//                     </p>

//                     <Link
//                         to="/products"
//                         className="continue-shopping-btn"
//                     >
//                         Start Shopping
//                     </Link>

//                 </div>

//             ) : (

//                 /* Cart Content */
//                 <div className="cart-layout">

//                     {/* Cart Products */}
//                     <div className="cart-products">

//                         <h2>Your Products</h2>

//                         {cartItems.map((product) => (
//                             <CartItem
//                                 product={product}
//                                 key={product.id}
//                             />
//                         ))}

//                         <Link
//                             to="/products"
//                             className="continue-shopping-link"
//                         >
//                             ← Continue Shopping
//                         </Link>

//                     </div>

//                     {/* Order Summary */}
//                     <aside className="cart-summary">

//                         <h2>Order Summary</h2>

//                         <div className="summary-row">
//                             <span>Total Items</span>
//                             <span>{totalItem}</span>
//                         </div>

//                         <div className="summary-row">
//                             <span>Subtotal</span>
//                             <span>${Number(totalPrice).toFixed(2)}</span>
//                         </div>

//                         <div className="summary-divider"></div>

//                         <div className="summary-total">
//                             <span>Total</span>
//                             <strong>
//                                 ${Number(totalPrice).toFixed(2)}
//                             </strong>
//                         </div>

//                         <Link
//                             to="/products"
//                             className="checkout-btn"
//                         >
//                             Proceed to Checkout
//                         </Link>

//                         <p className="secure-shopping">
//                             🔒 Secure shopping at Nega Store
//                         </p>

//                     </aside>

//                 </div>

//             )}

//         </section>
//     )
// }

// export default Cart
