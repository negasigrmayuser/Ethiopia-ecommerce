
import React from 'react'
import { Link } from 'react-router'
import '../style/Home.css'
import { categories, products } from '../data/products'

const Home = () => {

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">
          <p className="hero-subtitle">WELCOME TO NEGA STORE</p>

          <h1>
            Find Everything <br />
            You Need in <span>One Place.</span>
          </h1>

          <p>
            Discover quality products at affordable prices.
            Shop fashion, electronics and accessories.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img src={products[0].image} alt="Featured sneakers" />
        </div>

      </section>


      {/* CATEGORY SECTION */}
      <section className="home-section">

        <div className="section-heading">
          <div>
            <h2>Shop By Category</h2>
            <p>Explore our popular categories</p>
          </div>

          <Link to="/products">View All</Link>
        </div>

        <div className="category-grid">

          {categories.map((category) => (
            <Link
              to="/products"
              className="category-card"
              key={category.name}
            >

              <img src={category.image} alt={category.name} />

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

            </Link>
          ))}

        </div>

      </section>


      {/* FEATURED PRODUCTS */}
      <section className="home-section">

        <div className="section-heading">
          <div>
            <h2>Featured Products</h2>
            <p>Our popular products for you</p>
          </div>

          <Link to="/products">View All</Link>
        </div>

        <div className="home-product-grid">

          {products.slice(0, 4).map((product) => (

            <div className="home-product-card" key={product.id}>

              <div className="home-product-image">

                <img src={product.image} alt={product.name} />

                {product.badge && (
                  <span className="product-badge">
                    {product.badge}
                  </span>
                )}

              </div>

              <div className="home-product-info">

                <p className="product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <p className="product-price">
                  ETB {product.price.toLocaleString()}

                  {product.oldPrice && (
                    <del>
                      ETB {product.oldPrice.toLocaleString()}
                    </del>
                  )}
                </p>

                <Link to="/products" className="product-btn">
                  View Product
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ALL PRODUCTS */}
      <section className="home-section">

        <div className="section-heading">
          <div>
            <h2>Our Products</h2>
            <p>Discover more products in our store</p>
          </div>

          <Link to="/products">View All</Link>
        </div>

        <div className="home-product-grid">

          {products.map((product) => (

            <div className="home-product-card" key={product.id}>

              <div className="home-product-image">

                <img src={product.image} alt={product.name} />

                {product.badge && (
                  <span className="product-badge">
                    {product.badge}
                  </span>
                )}

              </div>

              <div className="home-product-info">

                <p className="product-category">
                  {product.category}
                </p>

                <h3>{product.name}</h3>

                <p className="product-price">
                  ETB {product.price.toLocaleString()}
                </p>

                <Link to="/products" className="product-btn">
                  View Product
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  )
}

export default Home
