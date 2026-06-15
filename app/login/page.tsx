"use client";

import { useState } from "react";

export default function LoginPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "loggedIn",
        "true"
      );

      window.location.href = "/";

    } else {

      alert("Invalid Username or Password");

    }

  };

  return (

    <div
      style={{
        background:"#0f172a",
        minHeight:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        color:"white"
      }}
    >

      <div
        style={{
          background:"#1e293b",
          padding:"40px",
          borderRadius:"12px",
          width:"350px"
        }}
      >

        <h1>MIKROTEK Login</h1>

        <br />

        <input
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          style={{
            width:"100%",
            padding:"10px"
          }}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={{
            width:"100%",
            padding:"10px"
          }}
        />

        <br />
        <br />

        <button
          onClick={login}
          style={{
            width:"100%",
            padding:"10px",
            cursor:"pointer"
          }}
        >
          Login
        </button>

      </div>

    </div>

  );

}