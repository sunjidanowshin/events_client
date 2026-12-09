import RegisterForm from "@/components/auth/RegisterForm";
import { getServerSession } from "@/lib/session";
import { safeRedirect } from "@/lib/validation";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Register",
};

export default async function RegisterPage({ searchParams }) {
  const session = await getServerSession();

  if (session) {
    redirect("/");
  }

  const params = (await searchParams) || {};
  const redirectTo = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect;

  return <RegisterForm redirectTo={safeRedirect(redirectTo)} />;
}
