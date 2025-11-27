import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Registation from './Registation';
import Login from './login';
import Home from './Home';
import './login.css'
 

 

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/Registation">Registation</Link> |{" "}
        <Link to="/Login">Login</Link> |{" "}
        
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/Registation" element={<Registation />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
       

      </Routes>
    </BrowserRouter>
  );
}

export default App;
