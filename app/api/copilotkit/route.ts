import { NextRequest, NextResponse } from "next/server";

// Using CopilotKit Cloud with publicApiKey
// No custom API route needed - this file can be deleted or left empty
// All AI requests go directly to CopilotKit Cloud

export const POST = async (req: NextRequest) => {
  return NextResponse.json(
    { message: 'Using CopilotKit Cloud - this endpoint is not used' },
    { status: 200 }
  );
};
