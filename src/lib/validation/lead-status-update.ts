import { z } from "zod";

import { leadStatusSchema } from "@/lib/validation/lead-record";

export const leadIdSchema = z.uuid();

export const leadStatusUpdateRequestSchema =
  z.strictObject({
    status: leadStatusSchema,
  });

export const leadStatusUpdateRecordSchema =
  z.strictObject({
    id: z.uuid(),
    status: leadStatusSchema,
    updated_at: z.string(),
  });

export const leadStatusUpdateSuccessSchema =
  z.strictObject({
    success: z.literal(true),
    lead: leadStatusUpdateRecordSchema,
  });

export type LeadStatusUpdateRecord = z.infer<
  typeof leadStatusUpdateRecordSchema
>;
