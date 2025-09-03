import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import axios from 'axios';
export default function Register() {

  const[email,setemail]=useState();
  const[password,setPassword]=useState();
  const[msg,setMsg]=useState();


  const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
      const res=await axios.post("http://localhost:3000/auth/register",{
      email,
      password,
    });
    setMsg(res.data.message);
  }
  catch(err){
    setMsg(err.message);
  }
  };

  return (
     <div  style={{
        border: "2px solid gray",
        padding: "30px",
        background: "DarkSalmon",
        borderRadius: "12px",
        width: "350px",
        margin: "80px auto",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}>
      <h1 style={{ marginBottom: "20px", color: "white" }}>Register</h1>
      <form onSubmit={handleSubmit} style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          textAlign: "left",
        }}>
      <label htmlFor="Email" style={{ fontWeight: "bold", color: "#222" }}>Email</label>
      <input type="email" placeholder="email" value={email} onChange={(e)=>setemail(e.target.value)}
      style={{
            padding: "10px",
            border: "1px solid #888",
            borderRadius: "8px",
            fontSize: "14px",
            outline: "none",
          }}/>
      
      <label htmlFor="password" style={{ fontWeight: "bold", color: "#222" }}>Password</label>
      <input type="text" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)}
      style={{
            padding: "10px",
            border: "1px solid #888",
            borderRadius: "8px",
            fontSize: "14px",
            outline: "none",
          }}/>
     
      {/* <NavLink to="/Login"> */}
        {" "}
        <button style={{
            padding: "10px 0px 10px 0px",
            margin:"0px 120px 10px 110px",
            border: "2px solid gray",
            borderRadius: "8px",
            backgroundColor: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.3s",
          }}>Register</button>
      {/* </NavLink> */}
      </form>
      {msg && <p style={{ marginTop: "15px", fontWeight: "bold", color: "#222" }}>{msg}</p>}
    </div>
  );
}
