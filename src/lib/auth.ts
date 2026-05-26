import { staffStore } from './data';
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@restaurant.com" },
        password: { label: "Şifrə", type: "password", placeholder: "••••••" }
      },
      async authorize(credentials) {
        if (!credentials?.email) return null;

        // Mock bazadan istifadəçini tapırıq
        const user = staffStore.find((s) => s.email === credentials.email && s.status === "active");

        // Demo proyekt olduğu üçün şifrə yoxlamasını sadə saxlayırıq (bütün istifadəçilər üçün şifrə eynidir)
        if (user && credentials.password === "123456") {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login", // Xüsusi login səhifəmiz
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "super-secret-key-restaurant-os-2026",
};