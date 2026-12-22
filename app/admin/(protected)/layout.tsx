import { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { getJwtSecret } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Dashboard | Growthik Media",
};

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;

  if (!token) {
    redirect("/admin/login");
  }

  let isAuthorized = false;
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (payload.role === "ADMIN" || payload.role === "SUPER_ADMIN") {
      isAuthorized = true;
    } else {
      console.log("[Layout] Forbidden role:", payload.role);
    }
  } catch (err: unknown) {
    console.error(
      "[Layout] Auth failed:",
      err instanceof Error ? err.message : String(err),
    );
  }

  if (!isAuthorized) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen w-full bg-[#0f172a] flex">
      <main className="w-full min-h-screen flex-1">{children}</main>
    </div>
  );
}
