import { z } from "zod";

export const leadStatusSchema = z.enum([
  "new",
  "contacted",
  "closed",
]);

export const leadRecordSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  budget_range: z.string(),
  message: z.string(),
  status: leadStatusSchema,
  created_at: z.string(),
  updated_at: z.string(),
});

export const leadRecordListSchema = z.array(
  leadRecordSchema,
);

export type LeadStatus = z.infer<
  typeof leadStatusSchema
>;

export type LeadRecord = z.infer<
  typeof leadRecordSchema
>;