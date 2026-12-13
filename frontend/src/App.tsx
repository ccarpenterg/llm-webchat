
import { CopilotChat } from "@copilotkit/react-core/v2";

const agentId = "default";

export default function App() {
  return (
    <div className="chat-wrapper">
        <CopilotChat agentId={agentId} />
        </div>
  );
}