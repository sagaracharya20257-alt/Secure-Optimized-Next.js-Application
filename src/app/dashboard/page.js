import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import DashboardClient from "./DashboardClient";

export const dynamic = "force-dynamic"; // enables SSR

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) return <div>Please login to access the dashboard.</div>;
  return <DashboardClient user={session.user} />;
}
