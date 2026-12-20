import React, { useContext, useState } from 'react'

import { Link, useNavigate } from 'react-router';
import AuthContext from '../context/AuthContext.jsx';

const Login = () => {
   
   const navigate=useNavigate();
   const { login }=useContext(AuthContext)
   
  const [formData,setFormData]=useState({
    email:"",
    password:"",
  })

  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  const [success,setSuccess]=useState("")

  const handleChange=(e)=>{
     const {name,value}=e.target;

     setFormData({
      ...formData,
      [name]:value
     })
  }

  const submitHandler=async(e)=>{
       e.preventDefault()
       setError("")
       
    try {

      setLoading(true)
    const userData=({
      email:formData.email,
      password:formData.password,
    })

    // await login(userData);
    const data=await login(userData);
     setSuccess(alert("login Succussefull"))
     navigate("/products")
     
    } catch (err) {
       setError(err?.response?.data?.message || "login faild!")

    }finally{
      setLoading(false)
    }
 

  }

  return (
    <div>
      <h1>Login to your Acoount</h1>
       {error && <h1>{error}</h1>}
     {/* {success && <h1>{success}</h1>} */}

      <form onSubmit={submitHandler}>
        <input type="text" name='email' value={formData.email} placeholder='Enter your email' onChange={handleChange} required/>
        <input type="text" name='password' value={formData.password} placeholder='Enter your password' onChange={handleChange} required/>
        <button type='submit' disabled={loading}>{loading ? "login to account...":"Login to Account"}</button>
      </form>
      <p>Do not have you account ? <Link to="/register">Register</Link></p>
    </div>
  )
}

export default Login





// import { useState } from "react";
// import { Link, useNavigate } from "react-router";
// import { loginUser } from "../services/authService";

// const Login = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: ""
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData({
//       ...formData,
//       [name]: value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");

//     try {
//       setLoading(true);

//       const data = await loginUser(formData);

//       console.log("Logged in user:", data.user);

//       navigate("/");

//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Login failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Welcome Back</h2>
//       <p>Login to your NegaStore account</p>

//       {error && <p className="error-message">{error}</p>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           name="email"
//           placeholder="Email address"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit" disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>

//       <p>
//         Don't have an account? <Link to="/register">Register</Link>
//       </p>
//     </div>
//   );
// };

// export default Login;
