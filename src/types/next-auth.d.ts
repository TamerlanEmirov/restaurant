import { DefaultSession, DefaultUser } from "next-auth"
import { StaffRole } from "./staff"

declare module "next-auth" {
  interface User extends DefaultUser {
    id: string
    role: StaffRole
  }

  interface Session {
    user: {
      id: string
      role: StaffRole
    } & DefaultSession["user"]
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    role: StaffRole
  }
}