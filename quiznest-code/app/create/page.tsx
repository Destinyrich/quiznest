import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import CreateQuizForm from "@/components/CreateQuizForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Create a quiz", robots: { index: false } };

export default async function Create() {
  const u = await currentUser();
  if (!u) redirect("/login");
  return <CreateQuizForm />;
}
