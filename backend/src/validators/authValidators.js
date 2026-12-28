import { z } from "zod";

const email = z
  .string("Email is required")
  .trim()
  .toLowerCase()
  .pipe(z.email("Please enter a valid email address"));

export const registerSchema = z.object({
  name: z
    .string("Name is required")
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email,
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters")
   
    .refine((value) => Buffer.byteLength(value) <= 72, "Password is too long"),
});

export const loginSchema = z.object({
  email,
  password: z.string("Password is required").min(1, "Password is required"),
});
