
import { serve } from "@hono/node-server";
import { HttpAgent } from "@ag-ui/client";

import {
    CopilotRuntime,
    createCopilotEndpoint,
} from "@copilotkit/runtime/v2";

// Connect to the Python FastAPI agent
const geminiAgent = new HttpAgent({
    url: process.env.AGENT_URL || "http://localhost:8000",

});

// Configure CopilotKit Runtime
const runtime = new CopilotRuntime({
    agents: {
        default: geminiAgent,
    },

});

// Create CopilotKit API endpoint
const app = createCopilotEndpoint({
    runtime,
    basePath: "/api/copilotkit",

});

// Start the runtime server
const port = 4002;

serve(
  {
    fetch: app.fetch,
    port,
  },
  () => {
    console.log(`CopilotKit Runtime server is running on http://localhost:${port}`);
  }
)