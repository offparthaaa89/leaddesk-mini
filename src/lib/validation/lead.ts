import { z } from "zod";

export const BUDGET_RANGES = [
  "Under $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000–$10,000",
  "$10,000+",
] as const;

export const leadFormSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, {
      error: "Enter at least 2 characters.",
    })
    .max(100, {
      error: "Name must be 100 characters or fewer.",
    }),

  email: z
    .string()
    .trim()
    .min(1, {
      error: "Email is required.",
    })
    .max(254, {
      error: "Email must be 254 characters or fewer.",
    })
    .pipe(
      z.email({
        error: "Enter a valid email address.",
      }),
    ),

  budgetRange: z.enum(BUDGET_RANGES, {
    error: "Select an estimated budget range.",
  }),

  message: z
    .string()
    .trim()
    .min(20, {
      error: "Add at least 20 characters so we can understand the project.",
    })
    .max(2000, {
      error: "Message must be 2,000 characters or fewer.",
    }),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;