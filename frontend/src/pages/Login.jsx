import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import AuthContext from '../context/AuthContext.jsx';
import '../style/Login.css';

const Login = () => {

  const navigate = useNavigate();
     //to get the priveous url
  const location=useLocation();
  const { login } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
    setLoading(true);

    try {
      const userData = {
        email: formData.email,
        password: formData.password,
      };

      await login(userData);
      const redirectTo=location.state?.from?.pathname ||"/products"

      navigate(redirectTo, { replace: true });

    } catch (err) {
      setError(
        err?.response?.data?.message || 'Invalid email or password.'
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

        {/* Login Card */}
        <div className="auth-card">

          <div className="auth-header">
            <Link to="/" className="auth-logo">
              NegaStore<span>.</span>
            </Link>

            <h1>Welcome Back!</h1>
            <p>Login to your account to continue shopping.</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={submitHandler}>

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
                type={showPassword ? "text":"password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
                />
                   <button
                    type="button"
                    className="password-toggle"
                    onClick={()=>setShowPassword(!showPassword)}
                    >
                     {showPassword ? "🙈" : "👁️"}
                   </button>
                
              </div>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              
              {loading ? 'Logging in...' : 'Login to Account'}
            </button>

          </form>

          <div className="auth-footer">
            <p>
              Don't have an account?
              <Link to="/register"> Create Account</Link>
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

export default Login;




// import React, { useContext, useState } from 'react'

// import { Link, useNavigate } from 'react-router';
// import AuthContext from '../context/AuthContext.jsx';

// const Login = () => {
   
//    const navigate=useNavigate();
//    const { login }=useContext(AuthContext)
   
//   const [formData,setFormData]=useState({
//     email:"",
//     password:"",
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
//        setError("")
       
//     try {

//       setLoading(true)
//     const userData=({
//       email:formData.email,
//       password:formData.password,
//     })

//     // await login(userData);
//     const data=await login(userData);
//      setSuccess(alert("login Succussefull"))
//      navigate("/products")
     
//     } catch (err) {
//        setError(err?.response?.data?.message || "login faild!")

//     }finally{
//       setLoading(false)
//     }
 

//   }

//   return (
//     <div>
//       <h1>Login to your Acoount</h1>
//        {error && <h1>{error}</h1>}
//      {/* {success && <h1>{success}</h1>} */}

//       <form onSubmit={submitHandler}>
//         <input type="text" name='email' value={formData.email} placeholder='Enter your email' onChange={handleChange} required/>
//         <input type="text" name='password' value={formData.password} placeholder='Enter your password' onChange={handleChange} required/>
//         <button type='submit' disabled={loading}>{loading ? "login to account...":"Login to Account"}</button>
//       </form>
//       <p>Do not have you account ? <Link to="/register">Register</Link></p>
//     </div>
//   )
// }

// export default Login




