// src/components/Hero.js
import Link from "next/link";

export default function Hero() {
  return (
    <section style={{ padding: 24, background: "#f7fafc", borderRadius: 8 }}>
      <h1>Secure & Optimized Next.js App</h1>
      <p>Personalized dashboard protected with NextAuth (Credentials + Google).</p>
      <div style={{ marginTop: 12 }}>
        <Link href="/dashboard">Go to Dashboard</Link>
      </div>
    </section>
  );
}
