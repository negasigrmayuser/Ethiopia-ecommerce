

import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import '../style/Navbar.css';

const Navbar = () => {

  const { totalItem } = useContext(CartContext);
  const { logout, user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      closeMenu();
      await logout();

      navigate('/login', { replace: true });

    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setLoggingOut(false);
    }
  };

  const linkClass = ({ isActive }) =>
    isActive ? 'nav-item active' : 'nav-item';

  return (
    <header className="navbar">

      {/* Logo */}
      <NavLink to="/" className="logo" onClick={closeMenu}>
        Nega<span>Store.</span>
      </NavLink>

      {/* Desktop Navigation */}
      <nav className="desktop-nav">

        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/products" className={linkClass}>
          Products
        </NavLink>

        <NavLink to="/cart" className={linkClass}>
          Cart
        </NavLink>

      </nav>

      {/* Right Actions */}
      <div className="nav-actions">

        <NavLink to="/cart" className="cart-icon">
          <span>🛒</span>
          <span className="cart-count">{totalItem}</span>
        </NavLink>

        {isAuthenticated ? (
          <>
           
            <span className="welcome-user">
              Hi, {user?.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </>
        ) : (
          <div className="auth-actions">
            <NavLink to="/login" className="login-btn">
              Login
            </NavLink>

            <NavLink to="/register" className="register-btn">
              Register
            </NavLink>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>
   
      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? 'show' : ''}`}
        onClick={closeMenu}
      />
      
      
      {/* Mobile Sidebar */}
      <aside className={`mobile-menu ${menuOpen ? 'open' : ''}`}>

        <div className="mobile-menu-header">
          <NavLink to="/" className="logo" onClick={closeMenu}>
            Nega<span>Store.</span>
          </NavLink>

          <button className="close-btn" onClick={closeMenu}>
            ✕
          </button>
        </div>

        {isAuthenticated && (
          <div className="mobile-user">
            Welcome, {user?.name}
          </div>
        )}

        <nav className="mobile-nav">

          <NavLink to="/" className={linkClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/products" className={linkClass} onClick={closeMenu}>
            Products
          </NavLink>

          <NavLink to="/cart" className={linkClass} onClick={closeMenu}>
            Cart : ({totalItem})
          </NavLink>

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className={linkClass} onClick={closeMenu}>
                Login
              </NavLink>

              <NavLink to="/register" className={linkClass} onClick={closeMenu}>
                Register
              </NavLink>
            </>
          ) : (
            <button
              className="mobile-logout"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? 'Logging out...' : 'Logout'}
            </button>
          )}

        </nav>

      </aside>

    </header>
  );
};

export default Navbar;




// import React, { useContext, useState } from 'react'
// //import {Link} from "react-router"
// import '../style/Navbar.css'
// import CartContext from '../context/CartContext'
// import { NavLink, useNavigate } from 'react-router'
// import AuthContext from '../context/AuthContext'

// const Navbar = () => {

//   const { totalItem}=useContext(CartContext)
//   const [menuOpen,setMenuOpen]=useState(false)
//   const {logout,user,isAuthenticated}=useContext(AuthContext)

//   const navigate=useNavigate()

//   const closeMenu = () => {
//       setMenuOpen(false)
//   }

// const handlogout=async()=>{
//   try {
//    await logout()
//     closeMenu();
//    navigate("/login");  
//   } catch (error) {
//     console.error("Logot faild:",error);
//   }

//  }

//   return (
//     <header className='navbar-container'>
        
//         {/* Logo */}
//       <NavLink to='/' className="logo" onClick={closeMenu}>
//          Nega<span>Store.</span>
//       </NavLink>

//         {/* Navigation links */}

//       <nav className={`nav-link ${menuOpen?"active":""}`}>

//         <NavLink to="/" onClick={closeMenu}>Home</NavLink>
//         <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
//         <NavLink to="/cart" onClick={closeMenu}>Cart</NavLink>

//         {isAuthenticated ?(
//           <>
//           <span>Wellcom, {user.name}</span>
//           <button onClick={handlogout}>Logout</button>
//           </>
//         ):(
//           <>
//         <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
//         <NavLink to="/register" onClick={closeMenu}>Register</NavLink>
//           </>
//         )}



//       </nav>

//        {/* Right side */}
//        <div className="nav-actions">
//         <NavLink to='/cart' className='cart-link'>
//          🛒
//          <span className="cart-count">{totalItem}</span>
//         </NavLink>

//          {/* Mobile menu button */}

//       <button
//           className="menu-btn"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle navigation menu"
//           aria-expanded={menuOpen}>
//          {menuOpen ? '✕' : '☰'}
//        </button>
//        </div>

      
     
//     </header>
   
//   )

// }

// export default Navbar

