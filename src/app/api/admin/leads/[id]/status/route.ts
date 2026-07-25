import {
  NextResponse,
  type NextRequest,
} from "next/server";

import { createClient } from "@/lib/supabase/server";
import {
  leadIdSchema,
  leadStatusUpdateRecordSchema,
  leadStatusUpdateRequestSchema,
} from "@/lib/validation/lead-status-update";

type StatusRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function jsonError(message: string, status: number) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    {
      status,
    },
  );
}

export async function PATCH(
  request: NextRequest,
  { params }: StatusRouteContext,
) {
  const requestOrigin = request.headers.get("origin");

  if (
    requestOrigin &&
    requestOrigin !== request.nextUrl.origin
  ) {
    return jsonError(
      "Request origin is not allowed.",
      403,
    );
  }

  const contentType =
    request.headers.get("content-type") ?? "";

  if (
    !contentType
      .toLowerCase()
      .includes("application/json")
  ) {
    return jsonError(
      "Content-Type must be application/json.",
      415,
    );
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return jsonError(
      "Authentication is required.",
      401,
    );
  }

  const { id } = await params;

  const idValidationResult =
    leadIdSchema.safeParse(id);

  if (!idValidationResult.success) {
    return jsonError(
      "The lead identifier is invalid.",
      400,
    );
  }

  let requestBody: unknown;

  try {
    requestBody = await request.json();
  } catch {
    return jsonError(
      "The request body contains invalid JSON.",
      400,
    );
  }

  const bodyValidationResult =
    leadStatusUpdateRequestSchema.safeParse(
      requestBody,
    );

  if (!bodyValidationResult.success) {
    return jsonError(
      "Select a valid lead status.",
      400,
    );
  }

  const {
    data: updatedRows,
    error: updateError,
  } = await supabase
    .from("leads")
    .update({
      status: bodyValidationResult.data.status,
    })
    .eq("id", idValidationResult.data)
    .select("id, status, updated_at");

  if (updateError) {
    console.error("Failed to update lead status.", {
      code: updateError.code,
      message: updateError.message,
    });

    return jsonError(
      "The lead status could not be updated.",
      500,
    );
  }

  if (!updatedRows?.length) {
    return jsonError(
      "The requested lead was not found.",
      404,
    );
  }

  const updatedLeadValidationResult =
    leadStatusUpdateRecordSchema.safeParse(
      updatedRows[0],
    );

  if (!updatedLeadValidationResult.success) {
    console.error(
      "Updated lead did not match the expected shape.",
      {
        issueCount:
          updatedLeadValidationResult.error.issues
            .length,
      },
    );

    return jsonError(
      "The lead status could not be confirmed.",
      500,
    );
  }

  return NextResponse.json(
    {
      success: true,
      lead: updatedLeadValidationResult.data,
    },
    {
      status: 200,
    },
  );
}
