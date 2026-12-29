import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'
import '../style/ProductList.css'
import { useEffect } from 'react'
import api from '../services/api.js'
import Loading from '../components/Loading.jsx'



const ProductList = () => {
      //useState
    const [products,setProducts]=useState([])
   
    const [loading,setLoading]=useState(true);

    const [error,setError]=useState(null)

    // 1. Search state
    const [search, setSearch] = useState('')

    // 2. Sorting state
    const [sort, setSort] = useState('default')

   // 3. Filter products by name or category
    const searchTerm = search.trim().toLowerCase()

    const filteredProducts = products.filter((product) => {

        return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        )

    })

  //Add useEffect to fetch products
 
useEffect(()=>{
   async function fetchProducts() {
    try {
        setLoading(true)
        setError(false)
    const response=await api.get("/products")  
    setProducts(response.data.products)
  } 
    catch (error) {
        setError(error.response?.data?.message || error.message||"fail to load")
    } finally{
        setLoading(false)
    }
    }
    fetchProducts();
},[])

if(loading){
    return <Loading message='Loading products...'/>
}
 if(error){
    return <h1>Error:{error}</h1>
 }
 if (products.length === 0) {
    return <p>No products found.</p>
}
    // 4. Sort filtered products
    const sortedProducts = [...filteredProducts]

    if (sort === 'low-high') {
        sortedProducts.sort((a, b) => a.price - b.price)
    }

    else if (sort === 'high-low') {
        sortedProducts.sort((a, b) => b.price - a.price)
    }

    else if (sort === 'name') {
        sortedProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        )
    }


    return (
        <section className="product-section">

            {/* Page Header */}
            <div className="product-header">

                <div>
                    <span className="product-subtitle">
                        OUR COLLECTION
                    </span>

                    <h1>Explore Our Products</h1>

                    <p>
                        Find your favorite products and discover something new.
                    </p>
                </div>

                <span className="product-count">
                    {sortedProducts.length} Products
                </span>

            </div>


           
{/* Search and Sorting Toolbar */}
<div className="product-toolbar">

    {/* Search Box */}
    <div className="search-box">

        <span className="search-icon">⌕</span>

        <input
            type="text"
            placeholder="Search products by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
            <button
                type="button"
                className="clear-search"
                onClick={() => setSearch('')}
                aria-label="Clear search"
            >
                ×
            </button>
        )}

    </div>

    {/* Sorting Box */}
    <div className="sort-box">

        <label htmlFor="sort-products">Sort by</label>

        <select
            id="sort-products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
        >
            <option value="default">Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
        </select>

    </div>

</div>



            {/* Product Grid */}
            <div className="product-grid">

                {sortedProducts.length > 0 ? (

                    sortedProducts.map((product) => (

                        <ProductCard
                            product={product}
                            key={product._id}
                        />

                    ))

                ) : (

                    <div className="empty-products">

                        <h2>No Products Found!</h2>

                        <p>
                            Try searching with another product name or category.
                        </p>

                        <button
                            onClick={() => setSearch('')}
                        >
                            Clear Search
                        </button>

                    </div>

                )}

            </div>

        </section>
    )
}

export default ProductList


// import React, { useState } from 'react'

// import ProductCard from '../components/ProductCard'
// import '../style/ProductList.css'
// const ProductList = ({ products = [] }) => {

//     // 1. Search state
//     const [search, setSearch] = useState('')

//     // 2. Sorting state
//     const [sort, setSort] = useState('default')


//     // 3. Filter products by name or category
//     const searchTerm = search.trim().toLowerCase()

//     const filteredProducts = products.filter((product) => {

//         return (
//             product.name.toLowerCase().includes(searchTerm) ||
//             product.category.toLowerCase().includes(searchTerm)
//         )

//     })


//     // 4. Sort filtered products
//     const sortedProducts = [...filteredProducts]

//     if (sort === 'low-high') {
//         sortedProducts.sort((a, b) => a.price - b.price)
//     }

//     else if (sort === 'high-low') {
//         sortedProducts.sort((a, b) => b.price - a.price)
//     }

//     else if (sort === 'name') {
//         sortedProducts.sort((a, b) =>
//             a.name.localeCompare(b.name)
//         )
//     }


//     return (
//         <section className="product-section">

//             {/* Page Header */}
//             <div className="product-header">

//                 <div>
//                     <span className="product-subtitle">
//                         OUR COLLECTION
//                     </span>

//                     <h1>Explore Our Products</h1>

//                     <p>
//                         Find your favorite products and discover something new.
//                     </p>
//                 </div>

//                 <span className="product-count">
//                     {sortedProducts.length} Products
//                 </span>

//             </div>


           
// {/* Search and Sorting Toolbar */}
// <div className="product-toolbar">

//     {/* Search Box */}
//     <div className="search-box">

//         <span className="search-icon">⌕</span>

//         <input
//             type="text"
//             placeholder="Search products by name or category..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//         />

//         {search && (
//             <button
//                 type="button"
//                 className="clear-search"
//                 onClick={() => setSearch('')}
//                 aria-label="Clear search"
//             >
//                 ×
//             </button>
//         )}

//     </div>

//     {/* Sorting Box */}
//     <div className="sort-box">

//         <label htmlFor="sort-products">Sort by</label>

//         <select
//             id="sort-products"
//             value={sort}
//             onChange={(e) => setSort(e.target.value)}
//         >
//             <option value="default">Default</option>
//             <option value="low-high">Price: Low to High</option>
//             <option value="high-low">Price: High to Low</option>
//             <option value="name">Name: A to Z</option>
//         </select>

//     </div>

// </div>



//             {/* Product Grid */}
//             <div className="product-grid">

//                 {sortedProducts.length > 0 ? (

//                     sortedProducts.map((product) => (

//                         <ProductCard
//                             product={product}
//                             key={product.id}
//                         />

//                     ))

//                 ) : (

//                     <div className="empty-products">

//                         <h2>No Products Found!</h2>

//                         <p>
//                             Try searching with another product name or category.
//                         </p>

//                         <button
//                             onClick={() => setSearch('')}
//                         >
//                             Clear Search
//                         </button>

//                     </div>

//                 )}

//             </div>

//         </section>
//     )
// }

// export default ProductList
