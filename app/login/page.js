import LoginForm from "@/components/auth/LoginForm";
import { safeRedirect } from "@/lib/validation";

export const metadata = {
  title: "Login",
};

export default async function LoginPage({ searchParams }) {
  const params = (await searchParams) || {};
  const redirect = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect;

  return <LoginForm redirectTo={safeRedirect(redirect)} />;
}
