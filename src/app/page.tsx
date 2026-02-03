import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import LandingPage from "@/styles/page";

export default async function Page() {
  const session = await auth();

  if (session) {
    redirect("/feed");
  }

  return <LandingPage />;
}
