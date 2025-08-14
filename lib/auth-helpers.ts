import bcrypt from "bcryptjs";
import { loginSchema } from "@/schemas/auth";
import { prisma } from "@/lib/db";

export async function authenticateUser(email: string, password: string) {
  const validatedData = loginSchema.parse({ email, password });

  const user = await prisma.user.findUnique({
    where: {
      email: validatedData.email,
    },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(
    validatedData.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    dateOfBirth: user.dateOfBirth,
  };
}