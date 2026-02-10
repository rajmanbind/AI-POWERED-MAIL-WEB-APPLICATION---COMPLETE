# Using GitHub Models Instead of OpenAI

## Why GitHub Models?

- ✅ **FREE tier available** with generous limits
- ✅ Access to GPT-4o, GPT-4, and other models
- ✅ No credit card required to start
- ✅ Same API interface as OpenAI
- ✅ Better for testing and development

## Setup Instructions

### 1. Get GitHub Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `AI Mail App`
4. Select scopes:
   - ✅ `repo` (if your repo is private)
   - ✅ `read:user`
5. Click **"Generate token"**
6. **Copy the token** (you won't see it again!)

### 2. Enable GitHub Models Access

1. Visit: https://github.com/marketplace/models
2. Click **"Get started for free"**
3. Accept the terms

### 3. Update Your `.env` File

```bash
# Option 1: Use GitHub Models (FREE)
USE_GITHUB_MODELS=true
GITHUB_TOKEN=github_pat_YOUR_TOKEN_HERE

# Option 2: Use OpenAI (PAID - requires credits)
USE_GITHUB_MODELS=false
OPENAI_API_KEY=sk-YOUR_OPENAI_KEY

# Keep these for Gmail
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

### 4. Update the Code

Replace `/app/api/copilotkit/route.ts` with:

```typescript
import { copilotRuntimeNextJSAppRouterEndpoint, OpenAIAdapter, CopilotRuntime } from "@copilotkit/runtime";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// GitHub Models Configuration
const useGitHubModels = process.env.USE_GITHUB_MODELS === 'true';

const openai = new OpenAI({
  apiKey: useGitHubModels 
    ? process.env.GITHUB_TOKEN 
    : process.env.OPENAI_API_KEY,
  baseURL: useGitHubModels 
    ? 'https://models.inference.ai.azure.com'
    : undefined,
});

class ErrorHandlingOpenAIAdapter extends OpenAIAdapter {
  async getResponse(options: any) {
    try {
      return await super.getResponse(options);
    } catch (error: any) {
      const errorMessage = error?.message || 
                          error?.error?.message || 
                          'AI service error';
      const serializedError = new Error(errorMessage);
      (serializedError as any).code = error?.code || 'AI_ERROR';
      throw serializedError;
    }
  }
}

const serviceAdapter = new ErrorHandlingOpenAIAdapter({ 
  openai,
  model: 'gpt-4o', // GitHub Models supports this
});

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
    const errorMessage = error?.message || 'AI service unavailable';
    return NextResponse.json(
      { type: 'RUN_ERROR', message: errorMessage, error: errorMessage },
      { status: 500 }
    );
  }
};
```

### 5. Restart Your Dev Server

```bash
npm run dev
```

## GitHub Models Free Tier Limits

- **Rate Limits**: 15 requests per minute, 150 per day
- **Models Available**: 
  - GPT-4o (recommended)
  - GPT-4o-mini
  - Phi-3, Mistral, Llama, and more

## Testing

Ask the AI assistant:
- "Compose an email to test@example.com"
- "Show me unread emails"
- "Search for emails from Alice"

## Comparison

| Feature | GitHub Models | OpenAI |
|---------|--------------|--------|
| Cost | FREE (with limits) | Pay per token |
| Setup | GitHub token | Credit card required |
| Models | GPT-4o, GPT-4, etc. | All OpenAI models |
| Best For | Development & Testing | Production |

## Switching Between Providers

Just change the `.env` variable:

```bash
# Use GitHub Models
USE_GITHUB_MODELS=true

# Use OpenAI
USE_GITHUB_MODELS=false
```

No code changes needed!
