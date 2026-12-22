import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { getJwtSecret } from "@/lib/admin-auth";

export default async function AdminRootRedirect() {
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;

  let signedIn = false;
  if (token) {
    try {
      await jwtVerify(token, getJwtSecret());
      signedIn = true;
    } catch {
      signedIn = false;
    }
  }

  // redirect() works by throwing, so it must stay outside the try block.
  redirect(signedIn ? "/admin/dashboard/" : "/admin/login/");
}
