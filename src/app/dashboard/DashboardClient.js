"use client";
import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("@/components/HeavyChart"), {
  ssr: false,
  loading: () => <div>Loading chart…</div>,
});

export default function DashboardClient({ user }) {
  return (
    <div>
      <h2>Welcome, {user?.name || "User"}!</h2>
      <HeavyChart />
    </div>
  );
}
