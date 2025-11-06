// src/app/page.js
import Image from "next/image";
import Link from "next/link";
import Hero from "../../src/components/Hero";

export const metadata = { title: "Secure Dashboard - Home" };

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <Hero />
      <section style={{ marginTop: 20 }}>
        <h2>Welcome</h2>
        <p>
          This is a demo app for the Secure & Optimized Next.js assignment. Try logging in:
        </p>
        <p>
          <Link href="/login">Login</Link> • <Link href="/signup">Sign up</Link> • <Link href="/dashboard">Dashboard</Link>
        </p>
      </section>
      <section style={{ marginTop: 16 }}>
        <Image
          src="/images/dashboard-hero.jpg"
          alt="Hero"
          width={1200}
          height={400}
          sizes="(max-width: 1024px) 100vw, 1200px"
        />
      </section>
    </main>
  );
}
