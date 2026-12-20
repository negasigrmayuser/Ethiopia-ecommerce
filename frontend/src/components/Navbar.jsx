import React, { useContext, useState } from 'react'
// import {Link} from "react-router"
import '../style/Navbar.css'
import CartContext from '../context/CartContext'
import { NavLink } from 'react-router'

const Navbar = () => {

  const { totalItem}=useContext(CartContext)
  const [menuOpen,setMenuOpen]=useState(false)
  
  const closeMenu=()=>{
      setMenuOpen(false)
  }


  return (
    <header className='navbar-container'>
        
        {/* Logo */}
      <NavLink to='/' className="logo" onClick={closeMenu}>
         Nega<span>Store.</span>
      </NavLink>

        {/* Navigation links */}

      <nav className={`nav-link ${menuOpen?"active":""}`}>

        <NavLink to="/" onClick={closeMenu}>Home</NavLink>

        <NavLink to="/products" onClick={closeMenu}>Products</NavLink>

        <NavLink to="/cart" onClick={closeMenu}>Cart</NavLink>
        <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
        <NavLink to="/register" onClick={closeMenu}>Register</NavLink>

      </nav>

       {/* Right side */}
       <div className="nav-actions">
        <NavLink to='/cart' className='cart-link'>
         🛒
         <span className="cart-count">{totalItem}</span>
        </NavLink>

         {/* Mobile menu button */}

      <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}>
         {menuOpen ? '✕' : '☰'}
       </button>
       </div>

      
     
    </header>
   
  )
}
export default Navbar
