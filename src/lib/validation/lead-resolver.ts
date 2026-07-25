import type {
    FieldError,
    FieldErrors,
    Resolver,
  } from "react-hook-form";
  
  import {
    leadFormSchema,
    type LeadFormValues,
  } from "@/lib/validation/lead";
  
  const leadFields = new Set<keyof LeadFormValues>([
    "name",
    "email",
    "budgetRange",
    "message",
  ]);
  
  function isLeadField(value: PropertyKey): value is keyof LeadFormValues {
    return (
      typeof value === "string" &&
      leadFields.has(value as keyof LeadFormValues)
    );
  }
  
  export const leadFormResolver: Resolver<LeadFormValues> = async (values) => {
    const result = leadFormSchema.safeParse(values);
  
    if (result.success) {
      return {
        values: result.data,
        errors: {},
      };
    }
  
    const errors: FieldErrors<LeadFormValues> = {};
  
    for (const issue of result.error.issues) {
      const field = issue.path[0];
  
      if (!isLeadField(field) || errors[field]) {
        continue;
      }
  
      Object.assign(errors, {
        [field]: {
          type: issue.code,
          message: issue.message,
        } satisfies FieldError,
      });
    }
  
    return {
      values: {},
      errors,
    };
  };