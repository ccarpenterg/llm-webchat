Webchat for LLMs
================

This is a starter repository for developing fullstack agentic applications. The main tech stack is CopilotKit which implements the AG-UI protocol.

The final product is a webchat ui similar to ChatGPT.com but in this case you take control of the ai agent, its tools and environment.

The backend is developed for Gemini models; if you use a different LLM provider you have to install CopilotKit on the bacend and modify the backend.

There are 3 pieces that you have to put together:

Launch the Fast API backend server

```bash
cd backednd
uv run --env-file .env uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Launch the CopilotKit runtime

```bash
cd runtime
npm run dev
```

Launch the CopilotKit / React frontend

```bash
cd frontend
npm run dev
```

### AG-UI Protocol


### CopilotKit


### Architecture -> frontend - runtime - backend

Frontend - React / Typescript: CopilotKit React Core

Runtime - CopilotKit Runtime / Node.js: Hono and CopilotRuntime

Backend - Python FastAPI: Google ADK and AG-UI adapter


### Dependencies

Backend:

```bash
uv init
uv add google-adk ag-ui-adk fastapi uvicorn python-dotenv
```

Runtime:

```bash
npm init -y
npm install @copilotkit/runtime @ag-ui/client hono @hono/node-server
npm install -D typescript tsx @types/node
```

Frontend:

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install @copilotkit/react-core @copilotkit/runtime
```