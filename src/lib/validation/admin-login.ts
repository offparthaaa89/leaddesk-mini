import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, {
      error: "Email is required.",
    })
    .pipe(
      z.email({
        error: "Enter a valid email address.",
      }),
    ),

  password: z
    .string()
    .min(1, {
      error: "Password is required.",
    }),
});

export type AdminLoginValues = z.infer<
  typeof adminLoginSchema
>;