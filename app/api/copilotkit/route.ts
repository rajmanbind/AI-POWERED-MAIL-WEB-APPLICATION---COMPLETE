import { copilotRuntimeNextJSAppRouterEndpoint, OpenAIAdapter, CopilotRuntime } from "@copilotkit/runtime";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const POST = async (req: NextRequest) => {
  try {
    // Using OpenAI API (CopilotKit requires full OpenAI API compatibility)
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey || apiKey === 'your-openai-key-here') {
      const errorMsg = 'OpenAI API key is missing. Get one from https://platform.openai.com/api-keys and add it to .env.local';
      console.error('API Key Error:', errorMsg);
      return NextResponse.json(
        { message: errorMsg, error: errorMsg },
        { status: 500 }
      );
    }

    // Initialize OpenAI client
    const openai = new OpenAI({
      apiKey,
    });

    const serviceAdapter = new OpenAIAdapter({ 
      openai,
      model: 'gpt-4o-mini', // More affordable model
    });
    
    const runtime = new CopilotRuntime();

    const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
      runtime,
      serviceAdapter,
      endpoint: '/api/copilotkit',
    });

    return handleRequest(req);
  } catch (error: any) {
    console.error('CopilotKit API error:', error);
    
    // Serialize error properly
    const errorMessage = error?.message || 
                        error?.error?.message || 
                        (typeof error === 'string' ? error : 'AI service unavailable');
    
    return NextResponse.json(
      {
        message: errorMessage,
        error: errorMessage
      },
      { status: 500 }
    );
  }
};
