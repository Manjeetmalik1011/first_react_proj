import { useState } from "react";
import {
  ChevronLeft24Regular,
  ChevronRight24Regular,
  Edit24Regular,
  Chat24Regular,
  Search24Regular
} from "@fluentui/react-icons";

interface Chat {
  id: number;
  title: string;
}

interface Props {
  chats: Chat[];
  activeId: number | null;
  setActiveId: (id: number) => void;
  onNewChat: () => void;
  onSearchChat: () => void;
}

const Sidebar: React.FC<Props> = ({
  chats,
  activeId,
  setActiveId,
  onNewChat,
  onSearchChat
}) => {
  const [open, setOpen] = useState(true);

  return (
    <div style={{
      width: open ? "260px" : "60px",
      transition: "0.3s",
      background: "#fff",
      borderRight: "1px solid #e5e5e5",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div>
        {/* Toggle */}
        <div style={{
          display: "flex",
          justifyContent: open ? "flex-end" : "center",
          padding: "10px"
        }}>
          <button onClick={() => setOpen(!open)}
            style={{ border: "none", background: "transparent", cursor: "pointer" }}>
            {open ? <ChevronLeft24Regular /> : <ChevronRight24Regular />}
          </button>
        </div>

        {/* New Chat */}
        <div style={{ padding: "0 10px" }}>
          <div className="sidebar-item" onClick={onNewChat}>
            <Edit24Regular />
            {open && <span>New chat</span>}
          </div>
        </div>

        <div style={{ padding: "0 10px" }}>
          <div className="sidebar-item" onClick={onSearchChat}>
            <Search24Regular />
            {open && <span>Search Chat</span>}
          </div>
        </div>

        {/* History */}
        {open && (
          <div style={{ padding: "10px" }}>
            <div style={{ fontWeight: 600, marginBottom: "8px" }}>Recents</div>

            {chats.map(chat => (
              <div
                key={chat.id}
                className={`sidebar-item ${activeId === chat.id ? "active" : ""}`}
                onClick={() => setActiveId(chat.id)}>
                <Chat24Regular />
                <span className="sidebar-text" style={{ fontSize: 14 }}>{chat.title}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Profile */}
      <div style={{ padding: "10px", borderTop: "1px solid #eee" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div className="avatar">M</div>
          {open && (
            <div>
              <div>Manjeet Malik</div>
              <div style={{ fontSize: "12px", color: "#888" }}>Free Plan</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;