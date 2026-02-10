import { copilotRuntimeNextJSAppRouterEndpoint, OpenAIAdapter, CopilotRuntime } from "@copilotkit/runtime";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Custom error handler for OpenAI
class ErrorHandlingOpenAIAdapter extends OpenAIAdapter {
  async getResponse(options: any) {
    try {
      return await super.getResponse(options);
    } catch (error: any) {
      // Serialize error properly before throwing
      const errorMessage = error?.message || 
                          error?.error?.message || 
                          error?.response?.data?.error?.message ||
                          'AI service error';
      
      const serializedError = new Error(errorMessage);
      (serializedError as any).code = error?.code || 'AI_ERROR';
      throw serializedError;
    }
  }
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const serviceAdapter = new ErrorHandlingOpenAIAdapter({ openai });
const runtime = new CopilotRuntime();

export const POST = async (req: NextRequest) => {
  try {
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
        message: errorMessage,
        error: errorMessage 
      },
      { status: 500 }
    );
  }
};
