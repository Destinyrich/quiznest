import NextAuth from "next-auth";
import { authOptions } from "@/lib/authOptions";
const h = NextAuth(authOptions);
export { h as GET, h as POST };
