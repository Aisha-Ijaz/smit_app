import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useAuth } from "../context/AuthContext";
import "./LiveChat.css";

let socket;

export default function LiveChat({ isOpen, onToggle }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [connected, setConnected] = useState(false);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef(null);
  const typingTimer = useRef(null);

  useEffect(() => {
    socket = io("http://localhost:5000", { withCredentials: true });

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("user_join", {
        userId: user._id,
        username: user.fullName,
        avatar: user.avatar,
      });
    });

    socket.on("disconnect", () => setConnected(false));

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, { ...msg, type: "message" }]);
      if (!isOpen) setUnread((u) => u + 1);
    });

    socket.on("system_message", (msg) => {
      setMessages((prev) => [...prev, { ...msg, type: "system" }]);
    });

    socket.on("online_users", (users) => setOnlineUsers(users));
    socket.on("user_typing", ({ username }) => {
      if (username !== user.fullName) setTypingUser(username);
    });
    socket.on("user_stop_typing", () => setTypingUser(null));

    return () => { socket.disconnect(); };
  }, [user]);

  useEffect(() => {
    if (isOpen) setUnread(0);
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || !connected) return;
    socket.emit("send_message", {
      text: input.trim(),
      senderId: user._id,
      senderName: user.fullName,
      senderAvatar: user.avatar,
    });
    socket.emit("stop_typing");
    setInput("");
  };

  const handleTyping = (e) => {
    setInput(e.target.value);
    socket.emit("typing", { username: user.fullName });
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => socket.emit("stop_typing"), 1500);
  };

  const getInitials = (name) =>
    name ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?";

  const formatTime = (ts) =>
    new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <button className={`chat-fab ${isOpen ? "fab-open" : ""}`} onClick={onToggle}>
        {isOpen
          ? <i className="fas fa-times"></i>
          : <>
              <i className="fas fa-comments"></i>
              {unread > 0 && <span className="fab-badge">{unread > 9 ? "9+" : unread}</span>}
            </>}
      </button>

      <div className={`chat-panel ${isOpen ? "chat-visible" : ""}`}>
        <div className="chat-header">
          <div className="chat-header-left">
            <div className={`conn-indicator ${connected ? "online" : "offline"}`}></div>
            <div>
              <h4>Live Support</h4>
              <span>{connected ? `${onlineUsers.length} online` : "Connecting..."}</span>
            </div>
          </div>
          <div className="online-stack">
            {onlineUsers.slice(0, 4).map((u, i) => (
              <div className="online-pip" key={i} title={u.username}>
                {u.avatar
                  ? <img src={`http://localhost:5000${u.avatar}`} alt={u.username} />
                  : <span>{getInitials(u.username)}</span>}
              </div>
            ))}
            {onlineUsers.length > 4 && (
              <div className="online-pip extra">+{onlineUsers.length - 4}</div>
            )}
          </div>
        </div>

        <div className="chat-body">
          {messages.length === 0 && (
            <div className="chat-empty">
              <i className="fas fa-comment-dots"></i>
              <p>No messages yet — say hello! 👋</p>
            </div>
          )}
          {messages.map((msg, idx) => {
            if (msg.type === "system") {
              return (
                <div key={idx} className="sys-msg">
                  <span>{msg.text}</span>
                </div>
              );
            }
            const isMine = msg.senderId === user._id;
            return (
              <div key={idx} className={`msg-row ${isMine ? "row-mine" : "row-theirs"}`}>
                {!isMine && (
                  <div className="msg-ava">
                    {msg.senderAvatar
                      ? <img src={`http://localhost:5000${msg.senderAvatar}`} alt={msg.senderName} />
                      : <span>{getInitials(msg.senderName)}</span>}
                  </div>
                )}
                <div className="msg-col">
                  {!isMine && <span className="msg-name">{msg.senderName}</span>}
                  <div className={`bubble ${isMine ? "bubble-me" : "bubble-them"}`}>
                    {msg.text}
                  </div>
                  <span className="msg-ts">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            );
          })}
          {typingUser && (
            <div className="typing-row">
              <span>{typingUser} is typing</span>
              <div className="typing-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef}></div>
        </div>

        <form className="chat-footer" onSubmit={handleSend}>
          <input className="chat-input" type="text" value={input}
            onChange={handleTyping}
            placeholder={connected ? "Type a message..." : "Connecting..."}
            disabled={!connected} />
          <button type="submit" className="send-btn" disabled={!input.trim() || !connected}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </>
  );
}