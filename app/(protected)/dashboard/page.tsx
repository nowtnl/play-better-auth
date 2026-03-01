import { signOutAction } from "@/app/actions/auth";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/sign-in");
  }
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1>Welcome to dashboard</h1>
      <p>User ID: {session.user.id}</p>
      <form action={signOutAction}>
        <button type="submit">Sign Out</button>
      </form>
    </div>
  );
};
export default DashboardPage;
