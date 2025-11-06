// src/app/about/page.js
export const revalidate = 60;
export const metadata = { title: "About - Secure Dashboard" };

export default function About() {
  return (
    <main style={{ padding: 24 }}>
      <h1>About (ISR)</h1>
      <p>This page is statically generated and revalidated every 60 seconds.</p>
    </main>
  );
}
