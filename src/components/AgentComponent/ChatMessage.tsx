// components/ChatMessage.tsx
interface Props {
  role: "user" | "bot";
  text: string;
}

const ChatMessage: React.FC<Props> = ({ role, text }) => {
  return (
    <div
      style={{
        textAlign: role === "user" ? "right" : "left",
        marginBottom: "10px"
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "10px",
          borderRadius: "10px",
          background: role === "user" ? "#0078d4" : "#f1f1f1",
          color: role === "user" ? "white" : "black"
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default ChatMessage;