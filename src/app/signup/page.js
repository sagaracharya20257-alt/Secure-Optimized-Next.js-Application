// src/app/signup/page.js
"use client";
import { useState } from "react";
import { addMockUser } from "@/lib/auth";
import Link from "next/link";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const ok = addMockUser({ email, name, password });
    if (!ok) {
      setMsg("User already exists");
    } else {
      // after signup, redirect to login
      window.location.href = "/login";
    }
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Sign up</h1>
      <form onSubmit={onSubmit}>
        <div>
          <label>Name</label><br />
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <label>Email</label><br />
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <button type="submit">Create account</button>
        </div>
      </form>
      {msg && <p style={{ color: "red" }}>{msg}</p>}
      <p style={{ marginTop: 12 }}>
        Already have an account? <Link href="/login">Login</Link>
      </p>
    </main>
  );
}
