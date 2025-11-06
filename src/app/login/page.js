// src/app/login/page.js
"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    if (res?.error) {
      setMsg("Invalid credentials");
    } else {
      // redirect to dashboard on success
      window.location.href = "/dashboard";
    }
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Login</h1>
      <form onSubmit={onSubmit}>
        <div>
          <label>Email</label><br />
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div style={{ marginTop: 8 }}>
          <button type="submit">Sign in</button>
        </div>
      </form>
      {msg && <p style={{ color: "red" }}>{msg}</p>}
      <p style={{ marginTop: 12 }}>
        No account? <Link href="/signup">Sign up</Link>
      </p>
      <div style={{ marginTop: 12 }}>
        <button onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>Sign in with Google</button>
      </div>
    </main>
  );
}
