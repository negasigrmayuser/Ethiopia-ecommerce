import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router'
import CartContext from '../context/CartContext'
import '../style/ProductCard.css'
import AuthContext from '../context/AuthContext'

const ProductCard = ({ product }) => {
  
  const navigate=useNavigate();
  const { addToCart } = useContext(CartContext)
  const {isAuthenticated}=useContext(AuthContext)
  
  
  const handleAddproduct=()=>{
     if(!isAuthenticated){
      navigate("/login");
      return
     }
     addToCart(product)
  }

  return (
    <article className="product-card">

      {/* Product Image */}
      <div className="product-image-container">

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}
         {/* `http://localhost:3000${product.image}`} */}
        <Link to={`/products/${product._id}`}>
          <img
            src={`http://localhost:8000${product.image}` || "/placeholder.png"} 
            alt={product.name}
            className="product-image"
          />
        </Link>

      </div>

      {/* Product Information */}
      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/products/${product._id}`}
          className="product-name-link"
        >
          <h3>{product.name}</h3>
        </Link>

        <div className="product-card-bottom">

          <p className="product-price">
            {product.price}
          </p>

          <button
            className="add-cart-btn"
            onClick={handleAddproduct}
            disabled={product.stock <=0}
          >
            {product.stock <= 0
              ? 'Out of Stock'
              : 'Add to Cart'}
          </button>

        </div>

      </div>

    </article>
  )
}

export default ProductCard











// import React, { useContext } from 'react'
// import CartContext from '../context/CartContext'
// import { Link } from 'react-router'

// const ProductCard = ({product}) => {
//     const {addToCart}= useContext(CartContext)
//   return (
//     <div>
//       <div key={product.id}>
//                 <div className='product-image-container'>
//               <Link to={`/products/${product.id}`}><img src={product.image} alt={product.category} className='product-image'/></Link>
           
//               </div>
//               <h1>{product.name}</h1>
//               <p>{product.price}</p>
//               <button onClick={()=>addToCart(product)}>Add To cart</button>
//       </div>
//     </div>
//   )
// }

// export default ProductCard
