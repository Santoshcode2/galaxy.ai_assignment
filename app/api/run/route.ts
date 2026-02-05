import { NextResponse } from "next/server";
import { tasks } from "@trigger.dev/sdk/v3";

export async function POST(req: Request) {
  try {
    const { nodes, edges } = await req.json();

    console.log("🚀 Sending task to the Brain...");

    // FIX: Switched from 'triggerAndPoll' to 'trigger' to fix the crash.
    // This sends the data but doesn't wait for the AI to finish (preventing timeouts).
    const handle = await tasks.trigger("process-workflow", {
      nodes,
      edges,
    });

    console.log("✅ Task Sent! ID:", handle.id);

    return NextResponse.json({ 
      success: true, 
      runId: handle.id,
      // Since we aren't waiting, we tell the user where to look
      result: "Request sent to AI! Check your 'Terminal 2' to see the generated text." 
    });

  } catch (error) {
    console.error("❌ CRITICAL ERROR:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}