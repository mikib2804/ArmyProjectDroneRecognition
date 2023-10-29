import { useState } from 'react'
import NavigationBar from './components/NavigationBar';
import {  BrowserRouter as Router, Link, Route, Routes,Outlet,useNavigate } from "react-router-dom";
import Login from './components/Login';
import Register from './components/Registr';
import './App.css'
import axios from "axios";
import PrivetRout from './components/PrivetRout';
function App() {
  const [user,setUser]=useState(null);
  
  return (
    <div className="App">
      <Router>
      <Routes>
        <Route path="/main" element={<PrivetRout><NavigationBar /></PrivetRout>} />
        <Route path="/reg" element={ <Register />}/>
        <Route path="/login" element={ <Login/>}/>
      </Routes>
      </Router>
    </div>
  )
}

export default App
