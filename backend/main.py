import uvicorn

from fastapi import FastAPI
from dotenv import load_dotenv

from google.adk.agents import LlmAgent
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint

#Load environment variables
load_dotenv()

# Create AI agent
agent = LlmAgent(
    name="gemini_assistant",
    model="gemini-3.6-flash",
    description="A helpful assistant that can answer questions and provide information.",
    instruction="Be helpful and fun!",
)

# Apply the AG-UI adapter to the agent
adk_agent = ADKAgent(
    adk_agent=agent,
    app_name="gemini_chat",
    user_id="demo_user",
    session_timeout_seconds=3600,
    use_in_memory_services=True,
)

# Create FastAPI app
app = FastAPI()

# Create the AG-UI endpoint for the agent
add_adk_fastapi_endpoint(
    app=app,
    agent=adk_agent,
    path="/",
)

# Health check
@app.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "gemini-chat-backend",
    }


# Start the app
if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)