
import React, { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import CartContext from '../context/CartContext'
import api from '../services/api'
import '../style/ProductDetaile.css'
import AuthContext from '../context/AuthContext'
import Loading from '../components/Loading'

const ProductDetaile = () => {

    const { addToCart } = useContext(CartContext)
    const {isAuthenticated}=useContext(AuthContext)
    const { id } = useParams()

    // Product API states
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate=useNavigate()
    const location=useLocation();
    
    //check is authounticated
  const handleAddproduct=()=>{
     if(!isAuthenticated){
      navigate("/login",{state :{from:location}});
      return
     }
     addToCart(product)
  }


    // Fetch one product from backend
    useEffect(() => {

        async function fetchProduct() {

            try {
                setLoading(true)
                setError(null)
                setProduct(null)

                const response = await api.get(`/products/${id}`)

                setProduct(response.data.product)

            } catch (error) {

                if (error.response?.status === 404) {
                    setProduct(null)
                } else {
                    setError(
                        error.response?.data?.message ||
                        error.message ||
                        'Failed to load product'
                    )
                }

            } finally {
                setLoading(false)
            }
        }

        fetchProduct()

    }, [id])


    // Loading state
    if (loading) {
        return <Loading/>
    }

    // Error state
    if (error) {
        return (
            <div className="product-not-found">
                <h1>Error: {error}</h1>
                <Link to="/products">
                    Back to Products
                </Link>
            </div>
        )
    }

      // Product not found
    if (!product) {
        return (
            <div className="product-not-found">
                <h1>Product Not Found!</h1>
                <Link to="/products">
                    Back to Products
                </Link>
            </div>
        )
    }

    return (
        <section className="product-details-page">

            <Link to="/products" className="back-link">
                ← Back to Products
            </Link>

            <div className="product-details-container">

                {/* Product Image */}
                <div className="product-details-image">

                    {/* {product.badge && (
                        <span className="details-badge">
                            {product.badge}
                        </span>
                    )} */}

                    <img
                        src={`http://localhost:8000${product.image}` || "/placeholder.png"}
                        alt={product.name}
                    />

                </div>

                {/* Product Information */}
                <div className="product-details-info">

                    <span className="details-category">
                        {product.category}
                    </span>

                    <h1>{product.name}</h1>

                    <h2 className="details-price">
                        ${product.price}
                    </h2>

                    <div className="details-divider"></div>

                    <h3>Product Description</h3>

                    <p className="details-description">
                        {product.description ||
                            'Discover quality and style with this carefully selected product from Nega Store.'}
                    </p>

                    {/* Stock Status */}
                    <div className="details-stock">

                        <span className={
                            product.stock > 0
                                ? 'stock-dot available'
                                : 'stock-dot unavailable'
                        }></span>

                        <span>
                            {product.stock > 0
                                ? `In Stock - ${product.stock} available`
                                : 'Currently Out of Stock'}
                        </span>

                    </div>

                    {/* Add to Cart */}
                    <button
                        className="details-add-cart"
                        onClick={handleAddproduct}
                        disabled={product.stock <= 0}
                    >
                        {product.stock > 0
                            ? 'Add to Cart'
                            : 'Out of Stock'}
                    </button>

                    <div className="details-features">
                        <p>✓ Quality Products</p>
                        <p>✓ Secure Shopping</p>
                        <p>✓ Customer Support</p>
                    </div>

                </div>

            </div>

        </section>
    )
}

export default ProductDetaile






// import React, { useContext, useEffect, useState } from 'react'
// import { Link, useParams } from 'react-router'
// import { products } from '../data/products'
// import CartContext from '../context/CartContext'
// import '../style/ProductDetaile.css'

// const ProductDetaile = () => {
    
//     const { addToCart } = useContext(CartContext)

//     const { id } = useParams()

//     const ProductId = Number(id)

    

//     const product = products.find(
//         (item) => item.id === ProductId
//     )

//     if(loading){
//         return <h1>Product Loading...</h1>
//     }

//     if(error){
//         return <h1>{error}</h1>
//     }

//     if (!product) {
//         return (
//             <div className="product-not-found">
//                 <h1>Product Not Found!</h1>
//                 <Link to="/products">
//                     Back to Products
//                 </Link>
//             </div>
//         )
//     }

//     return (
//         <section className="product-details-page">

//             {/* Back Link */}
//             <Link to="/products" className="back-link">
//                 ← Back to Products
//             </Link>

//             <div className="product-details-container">

//                 {/* Product Image */}
//                 <div className="product-details-image">

//                     {product.badge && (
//                         <span className="details-badge">
//                             {product.badge}
//                         </span>
//                     )}

//                     <img
//                         src={product.image}
//                         alt={product.name}
//                     />

//                 </div>

//                 {/* Product Information */}
//                 <div className="product-details-info">

//                     <span className="details-category">
//                         {product.category}
//                     </span>

//                     <h1>{product.name}</h1>

//                     <h2 className="details-price">
//                         ${product.price}
//                     </h2>

//                     <div className="details-divider"></div>

//                     <h3>Product Description</h3>

//                     <p className="details-description">
//                         {product.description ||
//                             'Discover quality and style with this carefully selected product from Nega Store.'}
//                     </p>

//                     {/* Stock Status */}
//                     <div className="details-stock">
//                         <span className={
//                             product.inStock
//                                 ? 'stock-dot available'
//                                 : 'stock-dot unavailable'
//                         }></span>

//                         <span>
//                             {product.inStock
//                                 ? 'In Stock - Ready to Ship'
//                                 : 'Currently Out of Stock'}
//                         </span>
//                     </div>

//                     {/* Add to Cart */}
//                     <button
//                         className="details-add-cart"
//                         onClick={() => addToCart(product)}
//                         disabled={!product.inStock}
//                     >
//                         {product.inStock
//                             ? 'Add to Cart'
//                             : 'Out of Stock'}
//                     </button>

//                     <div className="details-features">
//                         <p>✓ Quality Products</p>
//                         <p>✓ Secure Shopping</p>
//                         <p>✓ Customer Support</p>
//                     </div>

//                 </div>

//             </div>

//         </section>
//     )
// }

// export default ProductDetaile
