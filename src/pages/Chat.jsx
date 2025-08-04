import React, { useEffect, useState } from "react";
import axios from "axios";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({
    sender: "",
    receiver: "",
    message: "",
  });

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = () => {
    axios.get("http://localhost:5000/api/chat")
      .then((res) => setMessages(res.data))
      .catch((err) => console.error("Fetch chat error:", err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/chat", form);
      setForm({ sender: "", receiver: "", message: "" });
      fetchMessages();
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  return (
    <div>
      <h2>Chat</h2>
      <form onSubmit={handleSend}>
        <input
          name="sender"
          placeholder="Sender"
          value={form.sender}
          onChange={handleChange}
        />
        <input
          name="receiver"
          placeholder="Receiver"
          value={form.receiver}
          onChange={handleChange}
        />
        <input
          name="message"
          placeholder="Type a message"
          value={form.message}
          onChange={handleChange}
        />
        <button type="submit">Send</button>
      </form>

      <ul>
        {messages.map((msg) => (
          <li key={msg._id}>
            <strong>{msg.sender} → {msg.receiver}</strong>: {msg.message}
            <br />
            <small>{new Date(msg.timestamp).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Chat;
