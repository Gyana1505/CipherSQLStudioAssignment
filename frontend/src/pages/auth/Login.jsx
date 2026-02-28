import React from 'react'
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { login } from '../../axios/api';
import "./auth.css"
const Login = ({onLogin}) => {
    const [data, setData] = useState({
    email: "",
    password: ""
  })
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
   try {
      setLoading(true);
console.log("hello")
      const result = await login(data);
      
      console.log("hello")
       if (result) {
        onLogin(result);
         navigate("/assignments");
      }

    } catch (err) {
      setError(
        err.response?.result?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };
  return (

     <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Login to continue practicing SQL</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            value={data.email}
        onChange={(e) => setData({...data,email:e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={data.password}
        onChange={(e) => setData({...data,password:e.target.value})}
          />

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>


     
  )
}

export default Login


