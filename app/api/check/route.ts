
import { NextResponse } from "next/server";
import { runs } from "@trigger.dev/sdk/v3";

export async function POST(req: Request) {
  try {
    const { runId } = await req.json();

    // Ask Trigger.dev: "What is the status of this ID?"
    const run = await runs.retrieve(runId);

    if (run.status === "COMPLETED") {
      return NextResponse.json({ 
        status: "COMPLETED", 
        output: run.output 
      });
    } else if (run.status === "FAILED") {
      return NextResponse.json({ status: "FAILED", error: run.error });
    } else {
      // It is still "EXECUTING" or "QUEUED"
      return NextResponse.json({ status: "RUNNING" });
    }

  } catch (error) {
    return NextResponse.json({ status: "ERROR", error: "Failed to check status" }, { status: 500 });
  }
}