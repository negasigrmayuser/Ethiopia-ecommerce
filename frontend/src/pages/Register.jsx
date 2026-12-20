import React, { useState } from 'react'
import { registerUser } from '../services/authService';
import { Link } from 'react-router';
Link
const Register = () => {
   
  const [formData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
    confirmPassword:"",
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

       setError(""),
       setSuccess("")

    if(formData.password !== formData.confirmPassword){
       setError("password not much");
       return
    }

    try {

      setLoading(true)
    const userData=({
      name:formData.name,
      email:formData.email,
      password:formData.password,
    })

     const data=await registerUser(userData);
       setSuccess(data.message ||"Registration successful!") 
    } catch (err) {
       setError(err?.response?.data?.message || "Registration faild!")

    }finally{
      setLoading(false)
    }
 

  }

  return (
    <div>
      <h1>Create Acoount</h1>
       {error && <h1>{error}</h1>}
       {success && <h1>{success}</h1>}

      <form onSubmit={submitHandler}>
        <input type="text" name='name' value={formData.name} placeholder='Enter your name' onChange={handleChange} required/>
        <input type="email" name='email' value={formData.email} placeholder='Enter your email' onChange={handleChange} required/>
        <input type="password" name='password' value={formData.password} placeholder='Enter your password' onChange={handleChange} required/>
        <input type="password" name='confirmPassword' value={formData.confirmPassword} placeholder='Enter your confirm password' onChange={handleChange} required/>
        <button type='submit' disabled={loading}>{loading ? "Create account...":"Register"}</button>
      </form>
      <p>have you account ? <Link to="/login">Login</Link></p>
    </div>
  )
}

export default Register







// import { useState } from "react";
// import { Link } from "react-router";
// import { registerUser } from "../services/authService";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword:""
//   });

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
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
//     setSuccess("");

//     if (formData.password !==formData.confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     try {
//       setLoading(true);

//       const userData = {
//         name: formData.name,
//         email: formData.email,
//         password: formData.password
//       };

//       const data = await registerUser(userData);

//       setSuccess(data.message || "Registration successful!");

//       setFormData({
//         name: "",
//         email: "",
//         password: "",
//         confirmPassword: ""
//       });

//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Registration failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="register-container">
//       <h2>Create Account</h2>

//       {error && <p className="error-message">{error}</p>}
//       {success && <p className="success-message">{success}</p>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Full name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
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
//           minLength={8}
//         />

//         <input
//           type="password"
//           name="confirmPassword"
//           placeholder="Confirm password"
//           value={formData.confirmPassword}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit" disabled={loading}>
//           {loading ? "Creating account..." : "Register"}
//         </button>
//       </form>

//       <p>
//         Already have an account? <Link to="/login">Login</Link>
//       </p>
//     </div>
//   );
// };

// export default Register;

