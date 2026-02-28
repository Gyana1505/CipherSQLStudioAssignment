import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./nav.css"
import { getAuth, logout } from '../../axios/api';
import { useState } from 'react';
import { useEffect } from 'react';
const Navbar = () => {
   const [user, setUser] = useState(null); 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      console.log("gtyrrr")
      try {
        const res = await getAuth();

        console.log(res)
        if (res) {
          setUser(res.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };
  return (
     <nav className="navbar">
      <div className="logo">
        <Link to="/">SQLPractice</Link>
      </div>

      <div className="nav-buttons">
        {user ? (
          <>
            <span className="user-name">Hello, {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>

            <Link to="/register">
              <button className="register-btn">Register</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar