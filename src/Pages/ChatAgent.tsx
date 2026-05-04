import React, { useState } from "react";
import {
  Add24Regular,
  Mic24Regular,
  ArrowUp24Regular,
  Dismiss24Regular
} from "@fluentui/react-icons";
import Sidebar from "../components/AgentComponent/Sidebar";
import Login from "./Login";
import Register from "./Register";

interface Message {
  role: "user" | "bot";
  text: string;
}

interface Chat {
  id: number;
  title: string;
  messages: Message[];
}

const ChatAgent: React.FC = () => {

  const createMessages = (topic: string): Message[] => ([
    { role: "user", text: `Explain ${topic}` },
    { role: "bot", text: `${topic} is an important concept.prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax` },
    { role: "user", text: "Give example prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax" },
    { role: "bot", text: "Here is a simple example.prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax.." },
    { role: "user", text: "Use cases prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax?" },
    { role: "bot", text: "Used in real applications.prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax" },
    { role: "user", text: "Best practices? prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax" },
    { role: "bot", text: "Follow coding standards.prevent them from being rendered as text. Because JSX is a syntax extension that compiles to JavaScript, it requires JavaScript syntax to handle comments, rather than HTML comment syntax" }
  ]);

  const [chats, setChats] = useState<Chat[]>([
    { id: 1, title: "React Component Lifecycle", messages: createMessages("React lifecycle") },
    { id: 2, title: "ASP.NET Core API Design", messages: createMessages(".NET API") },
    { id: 3, title: "SQL Query Optimization", messages: createMessages("SQL optimization") },
    { id: 4, title: "JavaScript Closures Explained", messages: createMessages("closures") },
    { id: 5, title: "CSS Flexbox vs Grid", messages: createMessages("CSS layouts") },
    { id: 6, title: "TypeScript Interfaces vs Types", messages: createMessages("TypeScript") },
    { id: 7, title: "Authentication JWT Flow", messages: createMessages("JWT auth") }
  ]);

  const [activeId, setActiveId] = useState<number | null>(1);
  const [input, setInput] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authView, setAuthView] = useState<"login" | "register">("login");

  const activeChat = chats.find(c => c.id === activeId);

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now(),
      title: "New Chat",
      messages: []
    };

    setChats([newChat, ...chats]);
    setActiveId(newChat.id);
    setInput("");
  };

  const handleSearchChat = () => {
    setShowSearch(true);
  };

  const filteredChats = chats.filter(chat =>
      chat.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleSelectChat = (id: number) => {
    setActiveId(id);
    setShowSearch(false);
    setSearchText("");
  };

  const sendMessage = () => {
    if (!input.trim() || !activeChat) return;

    const userMsg: Message = { role: "user", text: input };
    const botMsg: Message = { role: "bot", text: "AI response 🤖" };

    const updatedChats = chats.map(chat => {
      if (chat.id === activeId) {
        return {
          ...chat,
          title: chat.messages.length === 0 ? input : chat.title,
          messages: [...chat.messages, userMsg, botMsg]
        };
      }
      return chat;
    });

    setChats(updatedChats);
    setInput("");
  };

  return (
      <div style={{ display: "flex", height: "100vh" }}>
            <Sidebar
              chats={chats}
              activeId={activeId}
              setActiveId={setActiveId}
              onNewChat={handleNewChat}
              onSearchChat={handleSearchChat} />

            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

            {/* TOP MENU */}
            <div style={{
              height: "60px",
              borderBottom: "1px solid #eee",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 20px",
              background: "#fff"
            }}>
              <h2 style={{ margin: 0, fontSize: "18px" }}>
                {activeChat?.title || "Select a chat"}
              </h2>

              <div style={{ display: "flex", gap: "15px", position: "relative" }}>

                {/* THREE DOT BUTTON */}
                <button
                  onClick={() => setShowMenu(prev => !prev)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "20px"
                  }}
                >
                  ⋯
                </button>

                {/* DROPDOWN */}
                {showMenu && (
                  <div style={{
                    position: "absolute",
                    top: "40px",
                    right: "0",
                    background: "#fff",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    width: "150px",
                    zIndex: 1000
                  }}>
                    
                  <div
                onClick={() => {
                setShowMenu(false);
                setAuthView("login");
                setShowAuthModal(true);
              }}
              style={{ padding: "10px", cursor: "pointer" }}>
              Login
            </div>

            <div
              onClick={() => {
                setShowMenu(false);
                setAuthView("register");
                setShowAuthModal(true);
              }}
              style={{ padding: "10px", cursor: "pointer" }}>
              Register
            </div>
            </div>
          )}

        </div>
      </div>

        {/* EMPTY SCREEN */}
        {activeChat && activeChat.messages.length === 0 ? (
          <div style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}>
            <div style={{
              width: "600px",
              display: "flex",
              alignItems: "center",
              border: "1px solid #ddd",
              borderRadius: "30px",
              padding: "10px 15px"
            }}>
              <Add24Regular />

              <input
                style={{ flex: 1, border: "none", outline: "none", margin: "0 10px" }}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
              />

              <Mic24Regular />

              <button className="send-btn" onClick={sendMessage}>
                <ArrowUp24Regular />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* MESSAGES */}
            <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
              {activeChat?.messages.map((msg, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: "15px",
                  alignItems: "flex-end",
                  gap: "10px"
                }}>
                  {msg.role === "user" && (
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: "#0078d4",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "14px",
                      flexShrink: 0,
                      order: 2
                    }}>
                      US
                    </div>
                  )}
                  <div style={{
                    display: "inline-block",
                    padding: "10px 15px",
                    borderRadius: "10px",
                    background: msg.role === "user" ? "#0078d4" : "#f1f1f1",
                    color: msg.role === "user" ? "white" : "black",
                    maxWidth: "60%",
                    order: msg.role === "user" ? 1 : 0
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* INPUT */}
            <div style={{ padding: "15px", borderTop: "1px solid #eee" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #ddd",
                borderRadius: "30px",
                padding: "10px 15px"
              }}>
                <Add24Regular />

                <input
                  style={{ flex: 1, border: "none", outline: "none", margin: "0 10px" }}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />

                <Mic24Regular />

                <button className="send-btn" onClick={sendMessage}>
                  <ArrowUp24Regular />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      {showSearch && (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.3)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000
      }}>
        <div style={{
          width: "500px",
          background: "#fff",
          borderRadius: "10px",
          padding: "20px",
          maxHeight: "70vh",
          display: "flex",
          flexDirection: "column"
        }}>
      
      {/* SEARCH INPUT */}
      <input
        placeholder="Search chats..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ddd",
          marginBottom: "15px"
        }}
      />

      {/* HISTORY LIST */}
      <div style={{ overflowY: "auto" }}>
        {filteredChats.length > 0 ? (
          filteredChats.map(chat => (
            <div
              key={chat.id}
              onClick={() => handleSelectChat(chat.id)}
              style={{
                padding: "10px",
                borderBottom: "1px solid #eee",
                cursor: "pointer"
              }}
            >
              {chat.title}
            </div>
          ))
        ) : (
          <div style={{ padding: "10px", color: "#888" }}>
            No results found
          </div>
        )}
      </div>

      {/* CLOSE BUTTON */}
      <button
      onClick={() => setShowSearch(false)}
      style={{
        position: "absolute",
        top: "130px",
        right: "506px",
        border: "none",
        background: "transparent",
        cursor: "pointer"
      }}>
      <Dismiss24Regular />
      </button>
      </div>
    </div>
    )}

      {showAuthModal && (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2000
      }}>
      <div style={{
        width: "500px",
        background: "#fff",
        borderRadius: "12px",
        padding: "20px",
        position: "relative"
      }}>

        {/* CLOSE BUTTON */}
        <button
          onClick={() => setShowAuthModal(false)}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            border: "none",
            background: "transparent",
            fontSize: "18px",
            cursor: "pointer"
          }}
        >
          ✕
        </button>

        {/* SWITCH LINK */}
        <div style={{ marginBottom: "10px", textAlign: "right" , position: "absolute" }}>
          {authView === "login" ? (
            <span
              style={{ cursor: "pointer", color: "#0078d4" }}
              onClick={() => setAuthView("register")}
            >
              Create account
            </span>
          ) : (
            <span
              style={{ cursor: "pointer", color: "#0078d4" }}
              onClick={() => setAuthView("login")}>
              Already have account?
            </span>
          )}
        </div>

        {/* RENDER PAGE */}
        {authView === "login" ? <Login /> : <Register />}

      </div>
    </div>
  )}
        

    </div>
  );
};

export default ChatAgent;