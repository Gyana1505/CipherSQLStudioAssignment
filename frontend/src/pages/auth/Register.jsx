import React from 'react'
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import "./auth.css"
import { register } from '../../axios/api';
const Register = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  })
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      console.log("hello")
      const result = await register(data);
      console.log(result)
      console.log("hello")
      console.log("hello")
      if (result) {
        onLogin(result);
        navigate("/assignments");
      }
      navigate("/assignments");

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
        <h2>Create Account</h2>
        <p className="auth-subtitle">Start solving SQL problems today</p>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            required
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            required
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />

          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register