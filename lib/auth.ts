import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { authenticateUser } from "./auth-helpers";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const user = await authenticateUser(
            credentials.email,
            credentials.password
          );

          return {
            id: user.id,
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            dateOfBirth: user.dateOfBirth,
          };
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
          throw new Error(error.message);
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as User).id;
        token.firstName = (user as User).firstName;
        token.lastName = (user as User).lastName;
        token.phone = (user as User).phone;
        token.dateOfBirth = (user as User).dateOfBirth;
      }
      return token;
    },
    async session({ session, token }) {
      const userWithId = session.user as typeof session.user & {
        id?: string;
        firstName?: string;
        lastName?: string;
        phone?: string;
        dateOfBirth?: string;
      };
      userWithId.id = token.id as string;
      userWithId.firstName = token.firstName as string;
      userWithId.lastName = token.lastName as string;
      userWithId.phone = token.phone as string;
      userWithId.dateOfBirth = token.dateOfBirth as string;

      return session;
    },
  },
};
