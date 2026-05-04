// ChatInput.tsx
interface Props {
  value: string;
  setValue: (v: string) => void;
  onSend: () => void;
}

const ChatInput: React.FC<Props> = ({ value, setValue, onSend }) => {
  return (
    <div className="chat-input-box">

      {/* + icon */}
      <span style={{ cursor: "pointer" }}>＋</span>

      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask anything"
      />

      {/* mic icon */}
      <span>🎤</span>

      {/* send */}
      <button onClick={onSend} style={{
        border: "none",
        background: "black",
        color: "white",
        borderRadius: "50%",
        width: "35px",
        height: "35px"
      }}>
        ↑
      </button>

    </div>
  );
};

export default ChatInput;