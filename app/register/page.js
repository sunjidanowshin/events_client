import RegisterForm from "@/components/auth/RegisterForm";
import { safeRedirect } from "@/lib/validation";

export const metadata = {
  title: "Register",
};

export default async function RegisterPage({ searchParams }) {
  const params = (await searchParams) || {};
  const redirect = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect;

  return <RegisterForm redirectTo={safeRedirect(redirect)} />;
}
