import { NextResponse } from "next/server";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";
import { leadFormSchema } from "@/lib/validation/lead";

type ErrorResponse = {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
};

type SuccessResponse = {
  success: true;
  message: string;
};

function errorResponse(
  message: string,
  status: number,
  errors?: Record<string, string[]>,
) {
  const response: ErrorResponse = {
    success: false,
    message,
    ...(errors ? { errors } : {}),
  };

  return NextResponse.json(response, { status });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    return errorResponse(
      "Content-Type must be application/json.",
      415,
    );
  }

  let requestBody: unknown;

  try {
    requestBody = await request.json();
  } catch {
    return errorResponse(
      "Request body contains malformed JSON.",
      400,
    );
  }

  const validationResult = leadFormSchema.safeParse(requestBody);

  if (!validationResult.success) {
    const flattenedErrors = z.flattenError(validationResult.error);

    const errors: Record<string, string[]> = {
      ...flattenedErrors.fieldErrors,
      ...(flattenedErrors.formErrors.length > 0
        ? { form: flattenedErrors.formErrors }
        : {}),
    };

    return errorResponse("Validation failed.", 400, errors);
  }

  const {
    name,
    email,
    budgetRange,
    message,
  } = validationResult.data;

  try {
    const supabase = await createClient();

    const { error } = await supabase.from("leads").insert({
      name,
      email,
      budget_range: budgetRange,
      message,
    });

    if (error) {
      console.error("Supabase lead insertion failed.", {
        code: error.code,
        message: error.message,
      });

      return errorResponse(
        "We could not submit your enquiry. Please try again.",
        500,
      );
    }

    const response: SuccessResponse = {
      success: true,
      message: "Lead submitted successfully.",
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error(
      "Unexpected lead-submission failure.",
      error instanceof Error ? error.message : "Unknown error",
    );

    return errorResponse(
      "We could not submit your enquiry. Please try again.",
      500,
    );
  }
}