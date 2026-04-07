import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ChartView from "./ChartView";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [chartData, setChartData] = useState([]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);

    try {
      const sessionId = "user1";

      const res = await axios.post(
        "https://retail-intelligence-backend-1-1.onrender.com/api/chat",
        {
          message: input,
          sessionId
        }
      );

      console.log("API RESPONSE:", res.data);

      // Chat message
      const botMsg = {
        text: res.data.reply || "No response",
        sender: "bot"
      };
      setMessages(prev => [...prev, botMsg]);

      // Handle chart data safely
      const data = res.data.data;

      if (Array.isArray(data) && data.length > 0) {
        setChartData(data);
      } else {
        setChartData([]);
      }

    } catch (error) {
      console.error(error);

      setMessages(prev => [
        ...prev,
        { text: "Something went wrong.", sender: "bot" }
      ]);

      setChartData([]);
    }

    setInput("");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>📊 Retail Intelligence</h2>

        {/* Chat Area */}
        <div style={styles.chat}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.message,
                ...(msg.sender === "user" ? styles.user : styles.bot)
              }}
            >
              {msg.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div style={styles.inputBar}>
          <input
            style={styles.input}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about sales, trends, inventory..."
            onKeyDown={e => e.key === "Enter" && sendMessage()}
          />
          <button style={styles.sendBtn} onClick={sendMessage}>
            ➤
          </button>
        </div>

        {/* Chart */}
        {Array.isArray(chartData) && chartData.length > 0 ? (
          <ChartView data={chartData} />
        ) : (
          <p style={styles.noChart}>No visual data for this query</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    width: "420px",
    backdropFilter: "blur(15px)",
    background: "rgba(30, 41, 59, 0.7)",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0 0 40px rgba(0,0,0,0.6)"
  },
  title: {
    color: "#38bdf8",
    textAlign: "center",
    marginBottom: "10px"
  },
  chat: {
    height: "320px",
    overflowY: "auto",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  message: {
    maxWidth: "75%",
    padding: "10px 14px",
    borderRadius: "15px",
    fontSize: "14px"
  },
  user: {
    alignSelf: "flex-end",
    background: "#38bdf8",
    color: "#000"
  },
  bot: {
    alignSelf: "flex-start",
    background: "#1e293b",
    color: "#fff"
  },
  inputBar: {
    display: "flex",
    marginTop: "10px",
    background: "#020617",
    borderRadius: "50px",
    padding: "5px"
  },
  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    padding: "10px"
  },
  sendBtn: {
    background: "#38bdf8",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    cursor: "pointer"
  },
  noChart: {
    color: "#94a3b8",
    marginTop: "10px",
    textAlign: "center"
  }
};