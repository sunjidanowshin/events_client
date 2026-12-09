import LoginForm from "@/components/auth/LoginForm";
import { getServerSession } from "@/lib/session";
import { safeRedirect } from "@/lib/validation";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Login",
};

export default async function LoginPage({ searchParams }) {
  const session = await getServerSession();

  if (session) {
    redirect("/");
  }

  const params = (await searchParams) || {};
  const redirectTo = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect;

  return <LoginForm redirectTo={safeRedirect(redirectTo)} />;
}
