import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import { prisma } from "./prisma";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [CredentialsProvider({
    credentials: { email: {}, password: {} },
    async authorize(c) {
      const u = c?.email ? await prisma.user.findUnique({ where: { email: c.email } }) : null;
      if (!u || !c?.password || !(await bcrypt.compare(c.password, u.passwordHash))) return null;
      return { id: u.id, email: u.email, name: u.name };
    },
  })],
};
