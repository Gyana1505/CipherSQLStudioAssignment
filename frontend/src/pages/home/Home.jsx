import React from 'react'
import { Link } from 'react-router-dom'
import "./home.css"
import Navbar from '../../component/navbar/Navbar'
const Home = () => {
  return (
    <>
    <Navbar/>
    <div className="hero">
        <h1>Master SQL The Smart Way</h1>
        <p>
          Practice real-world SQL problems, execute queries live, 
          and get AI-powered hints.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            <button className="primary-btn">Get Started</button>
          </Link>

          <Link to="/login">
            <button className="secondary-btn">Login</button>
          </Link>
        </div>
      </div>
      </>
  )
}

export default Home