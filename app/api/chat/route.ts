import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { runWorkflow } from "@/agent/workflow";

const ChatRequestSchema = z.object({
  message: z.string().min(1, "Message is required"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { message } = ChatRequestSchema.parse(body);

    const result = await runWorkflow(message);

    return NextResponse.json({
      success: true,
      data: {
        reasoning: result.reasoning,
        decision: result.decision,
        finalResponse: result.finalResponse,
      },
    });
  } catch (error) {
    console.error(error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: error.issues[0]?.message ?? "Invalid request",
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}