import { headers } from "next/headers";
import { SignJWT } from "jose";
import { auth } from "@/lib/auth";

// Creates a short lived JWT for the Express API. The API server trusts tokens
// signed with the same JWT_SECRET.
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user?.email) {
    return Response.json({ message: "Please login to continue" }, { status: 401 });
  }

  if (!process.env.JWT_SECRET) {
    return Response.json({ message: "JWT secret is not configured" }, { status: 500 });
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const token = await new SignJWT({
    email: session.user.email,
    name: session.user.name || session.user.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(secret);

  return Response.json({ token });
}
