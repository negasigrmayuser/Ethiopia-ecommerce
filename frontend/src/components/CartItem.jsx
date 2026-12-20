
import React, { useContext } from 'react'
import { Link } from 'react-router'
import CartContext from '../context/CartContext'
import '../style/Cart.css'

const CartItem = ({ product }) => {

    const {
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
    } = useContext(CartContext)

    return (
        <article className="cart-item">

            {/* Product Image */}
            <div className="cart-item-image">
                <Link to={`/products/${product._id}`}>
                    <img
                        src={`http://localhost:8000${product.image}` || "/placeholder.png"}
                        alt={product.name}
                    />
                </Link>
            </div>

            {/* Product Information */}
            <div className="cart-item-info">

                <Link
                    to={`/products/${product._id}`}
                    className="cart-product-name"
                >
                    <h3>{product.name}</h3>
                </Link>

                <p className="cart-product-category">
                    {product.category}
                </p>

                <p className="cart-product-price">
                    ${product.price}
                </p>

                {/* Quantity Controls */}
                <div className="cart-item-actions">

                    <div className="quantity-control">

                        <button
                            onClick={() => decreaseQuantity(product._id)}
                            disabled={product.quantity <= 1}
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span>{product.quantity}</span>

                        <button
                            onClick={() => increaseQuantity(product._id)}
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>

                    <button
                        className="remove-cart-btn"
                        onClick={() => removeFromCart(product._id)}
                    >
                        Remove
                    </button>

                </div>

            </div>

            {/* Product Subtotal */}
            <div className="cart-item-subtotal">
               ${(product.price *product.quantity).toFixed(2)}
            </div>

        </article>
    )
}

export default CartItem
