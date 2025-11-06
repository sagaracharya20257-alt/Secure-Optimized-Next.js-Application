// src/components/HeavyChart.js
"use client";
import { useEffect } from "react";

export default function HeavyChart() {
  useEffect(() => {
    // imagine heavy library initialization here
  }, []);

  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      <strong>Client-side heavy chart</strong>
      <div style={{ height: 200, background: "#fafafa", marginTop: 8 }}>Chart area</div>
    </div>
  );
}
