import React from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import ProductDetaile from './pages/ProductDetaile'
// import { products } from './data/products'
import Footer from './components/Footer'
import Register from './pages/Register'
import Login from './pages/Login'
import ProtectedRoute from './routes/ProtectedRoute'
ProtectedRoute




const App = () => {
   const location=useLocation();

   const isAuthPage=
          location.pathname==="/login" ||
          location.pathname==="/register"

  return (
    <div>
      
      {!isAuthPage && <Navbar/>} 
      {/* <Navbar/> */}
      <Routes>
          <Route element={<Home/>} path='/' />
          <Route element={<ProductList />} path='/products'/>
          <Route element={<ProtectedRoute> 
                              <Cart/>
                          </ProtectedRoute> } path='/cart'/>
                          
          <Route element={<ProductDetaile/>} path='/products/:id'/> 
          <Route element={<Register/>} path='/register'/>
          <Route path="/login" element={<Login />} />
      </Routes>
      {!isAuthPage && <Footer/>}
      
    </div>
  )
}

export default App


// import React from 'react'
// import { Route, Routes } from 'react-router'
// import Navbar from './components/Navbar'
// import Home from './pages/Home'
// import ProductList from './pages/ProductList'
// import Cart from './pages/Cart'

// import ProductDetaile from './pages/ProductDetaile'
// import { products } from './data/products'
// import Footer from './components/Footer'




// const App = () => {
   
//   return (
//     <div>
      
//       <Navbar/> 
//       <Routes>
//           <Route element={<Home/>} path='/' />
//           <Route element={<ProductList products={products}/>} path='/products'/>
//           <Route element={<Cart/>} path='/cart'/>
//           <Route element={<ProductDetaile/>} path='/products/:id'/> 
//       </Routes>
//       <Footer/>
      
//     </div>
//   )
// }

// export default App
