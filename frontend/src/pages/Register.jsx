
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { registerUser } from '../services/authService';
import '../style/Login.css';

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    // Check password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };

      const data = await registerUser(userData);

      setSuccess(data.message || 'Registration successful!');

      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });

      // Redirect to login after successful registration
      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (err) {
      setError(
        err?.response?.data?.message || 'Registration failed!'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* Back to Home */}
        <Link to="/" className="back-home">
          ← Continue shopping
        </Link>

        {/* Register Card */}
        <div className="auth-card">

          <div className="auth-header">

            <Link to="/" className="auth-logo">
              NegaStore<span>.</span>
            </Link>

            <h1>Create Account</h1>

            <p>
              Join NegaStore and start shopping today.
            </p>

          </div>

          {/* Error Message */}
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="auth-success" role="status">
              {success}
            </div>
          )}

          <form onSubmit={submitHandler}>

            {/* Full Name */}
            <div className="form-group">

              <label htmlFor="name">Full Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />

            </div>

            {/* Email */}
            <div className="form-group">

              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />

            </div>

            {/* Password */}
            <div className="form-group">

              <label htmlFor="password">Password</label>
            <div className="password-wrapper">
                <input
                type={showPassword ?"text" : "password"}
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button type="button" className="password-toggle" onClick={()=>setShowPassword(!showPassword)}>
               {showPassword ? "🙈" : "👁️"}
              </button>
            </div>


            </div>

            {/* Confirm Password */}
            <div className="form-group">

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

            <div className="password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
            
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

          </form>

          <div className="auth-footer">

            <p>
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>

        </div>

        <p className="auth-bottom-text">
          © 2026 NegaStore. All rights reserved.
        </p>

      </div>

    </div>
  );
};

export default Register;




// import React, { useState } from 'react'
// import { registerUser } from '../services/authService';
// import { Link } from 'react-router';
// Link
// const Register = () => {
   
//   const [formData,setFormData]=useState({
//     name:"",
//     email:"",
//     password:"",
//     confirmPassword:"",
//   })

//   const [error,setError]=useState("");
//   const [loading,setLoading]=useState(false);
//   const [success,setSuccess]=useState("")

//   const handleChange=(e)=>{
//      const {name,value}=e.target;

//      setFormData({
//       ...formData,
//       [name]:value
//      })
//   }

//   const submitHandler=async(e)=>{
//        e.preventDefault()

//        setError(""),
//        setSuccess("")

//     if(formData.password !== formData.confirmPassword){
//        setError("password not much");
//        return
//     }

//     try {

//       setLoading(true)
//     const userData=({
//       name:formData.name,
//       email:formData.email,
//       password:formData.password,
//     })

//      const data=await registerUser(userData);
//        setSuccess(data.message ||"Registration successful!") 
//     } catch (err) {
//        setError(err?.response?.data?.message || "Registration faild!")

//        setFormData({
//         name:"",
//         email:"",
//         password:"",
//         confirmPassword:""
//        })

//     }finally{
//       setLoading(false)
//     }
 

//   }

//   return (
//     <div>
//       <h1>Create Acoount</h1>
//        {error && <h1>{error}</h1>}
//        {success && <h1>{success}</h1>}

//       <form onSubmit={submitHandler}>
//         <input type="text" name='name' value={formData.name} placeholder='Enter your name' onChange={handleChange} required/>
//         <input type="email" name='email' value={formData.email} placeholder='Enter your email' onChange={handleChange} required/>
//         <input type="password" name='password' value={formData.password} placeholder='Enter your password' onChange={handleChange} required/>
//         <input type="password" name='confirmPassword' value={formData.confirmPassword} placeholder='Enter your confirm password' onChange={handleChange} required/>
//         <button type='submit' disabled={loading}>{loading ? "Create account...":"Register"}</button>
//       </form>
//       <p>have you account ? <Link to="/login">Login</Link></p>
//     </div>
//   )
// }

// export default Register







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

