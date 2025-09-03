import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { NavLink } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";

function App() {
  return (
    <div>
      <nav style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "15px 0px 3px 0px",
    backgroundColor: "Cornsilk",

    fontFamily: "Arial, sans-serif",
  }}>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
      <Routes>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </div>
  );
}

export default App;
