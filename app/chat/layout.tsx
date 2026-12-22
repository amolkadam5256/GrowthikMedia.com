import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";

// Chat transcripts contain customer contact details, so admins only.
export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAdmin())) redirect("/admin/login");
  return children;
}
