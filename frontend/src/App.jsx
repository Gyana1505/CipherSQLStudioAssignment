
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Assignments from './pages/assignment/Assignments';
import AssignmentDetail from './pages/assignmentDetail/AssignmentDetail';
import { getAuth } from "./axios/api";

function App() {
 const [isLoggedIn, setIsLoggedIn] = useState(null); // null = loading

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await getAuth()
        setIsLoggedIn(res.user); 
        
      } catch (err) {
        setIsLoggedIn(false);
      }
    };

    checkAuth();
  }, []);
   const handleLogin = (userData) => setIsLoggedIn(userData);
  return (
    <BrowserRouter>
      <Routes>
             <Route path="/" element={!isLoggedIn ?<Home /> : <Assignments />} />
             <Route path="/login" element={!isLoggedIn ? <Login onLogin={handleLogin}/>:<Assignments />} />
             <Route path="/register" element={<Register onLogin={handleLogin}/>} />
             <Route path="/assignments" element={isLoggedIn ? <Assignments /> : <Home/>} />
             <Route path="/assignment/:id" element={isLoggedIn ? <AssignmentDetail /> : <Home/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
