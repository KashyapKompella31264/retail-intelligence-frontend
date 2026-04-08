import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ChartView from "./ChartView";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (overrideInput) => {
    const messageText = overrideInput || input;
    if (!messageText.trim()) return;

    setChartData([]); // Clear previous graph
    const userMsg = { text: messageText, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("https://retail-intelligence-backend-1-1.onrender.com/api/chat", {
        message: messageText,
        sessionId: "user1"
      });

      setMessages(prev => [...prev, { text: res.data.reply, sender: "bot" }]);
      
      if (res.data.data && res.data.data.length > 0) {
        setChartData(res.data.data);
      }
    } catch (error) {
      setMessages(prev => [...prev, { text: "Error connecting to server.", sender: "bot" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <aside style={styles.sidebar}>
        <div style={styles.logoSection}>
          <div style={styles.logoIcon}>📊</div>
          <h1 style={styles.logoText}>Retail Intelligence</h1>
        </div>
        
        <nav style={styles.nav}>
          <div style={{...styles.navItem, ...styles.activeNavItem}}>💬 General Chat</div>
          <div style={styles.navItem}>📁 Sales Records</div>
          <div style={styles.navItem}>📈 Analytics</div>
          <div style={styles.navItem}>🔔 Notifications</div>
        </nav>

        <div style={styles.logoutBtn}>🚪 Logout</div>
      </aside>

      <main style={styles.mainContent}>
        <header style={styles.topHeader}>
          <span style={styles.headerTitle}>💬 General Chat</span>
          <div style={styles.userProfile}>K</div>
        </header>

        <div style={styles.scrollArea}>
          {messages.length === 0 ? (
            <div style={styles.welcomeState}>
              <div style={styles.welcomeIcon}>🚀</div>
              <h2 style={styles.welcomeTitle}>How can I help you today?</h2>
              <div style={styles.quickActions}>
                {/* Updated Action Cards */}
                <div style={styles.actionCard} onClick={() => sendMessage("Analyze Top Products")}>
                   Analyze Top Products
                </div>
                <div style={styles.actionCard} onClick={() => sendMessage("Which day had highest sales?")}>
                   Highest Sales Day
                </div>
              </div>
            </div>
          ) : (
            <div style={styles.messageList}>
              {messages.map((msg, i) => (
                <div key={i} style={{ ...styles.message, ...(msg.sender === "user" ? styles.user : styles.bot) }}>
                  {msg.text}
                </div>
              ))}
              
              {loading && <div style={{...styles.message, ...styles.bot}}>Typing...</div>}
              
              {chartData.length > 0 && (
                <div key={`chart-${messages.length}`} style={styles.chartContainer}>
                  <ChartView data={chartData} />
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>

        <div style={styles.footer}>
          <div style={styles.inputContainer}>
            <button style={styles.iconBtn}>☰</button>
            <input
              style={styles.input}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={e => e.key === "Enter" && sendMessage()}
            />
            <button style={styles.sendBtn} onClick={() => sendMessage()}>➤</button>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "row",
    background: "#080b12",
    overflow: "hidden",
    fontFamily: "system-ui, sans-serif",
  },
  sidebar: {
    width: "280px",
    background: "#0f172a",
    display: "flex",
    flexDirection: "column",
    padding: "32px 20px",
    color: "#f8fafc",
    borderRight: "1px solid #1e293b",
  },
  logoSection: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "48px" },
  logoIcon: { fontSize: "24px" },
  logoText: { fontSize: "18px", fontWeight: "700", margin: 0 },
  nav: { flex: 1 },
  navItem: {
    padding: "14px 16px",
    borderRadius: "12px",
    marginBottom: "8px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#94a3b8",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  activeNavItem: { 
    background: "rgba(59, 130, 246, 0.15)", 
    color: "#3b82f6", 
    fontWeight: "600",
    borderLeft: "4px solid #3b82f6" 
  },
  logoutBtn: { padding: "12px 16px", color: "#f87171", cursor: "pointer", fontSize: "14px", marginTop: "auto" },
  mainContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    position: "relative",
  },
  topHeader: {
    padding: "16px 40px",
    borderBottom: "1px solid #1e293b",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(15, 23, 42, 0.5)",
    backdropFilter: "blur(10px)",
  },
  headerTitle: { fontWeight: "600", color: "#f8fafc" },
  userProfile: { width: "35px", height: "35px", borderRadius: "50%", background: "#3b82f6", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" },
  scrollArea: { 
    flex: 1, 
    overflowY: "auto", 
    padding: "40px 15% 150px 15%", 
  },
  welcomeState: { textAlign: "center", marginTop: "10vh" },
  welcomeIcon: { fontSize: "60px", marginBottom: "20px" },
  welcomeTitle: { fontSize: "32px", fontWeight: "800", color: "#f8fafc" },
  quickActions: { display: "flex", gap: "20px", marginTop: "40px", justifyContent: "center" },
  actionCard: { 
    padding: "24px", 
    background: "#0f172a", 
    border: "1px solid #1e293b", 
    borderRadius: "20px", 
    cursor: "pointer", 
    color: "#cbd5e1",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    transition: "0.2s"
  },
  messageList: { display: "flex", flexDirection: "column", gap: "24px" },
  message: { maxWidth: "75%", padding: "14px 20px", borderRadius: "20px", fontSize: "15px" },
  user: { alignSelf: "flex-end", background: "#3b82f6", color: "white", borderBottomRightRadius: "4px" },
  bot: { alignSelf: "flex-start", background: "#1e293b", color: "#f8fafc", borderBottomLeftRadius: "4px", border: "1px solid #334155" },
  chartContainer: { 
    width: "100%", 
    background: "#0f172a", 
    padding: "24px", 
    borderRadius: "24px", 
    border: "1px solid #1e293b",
    marginTop: "16px"
  },
  footer: { position: "absolute", bottom: "40px", left: "0", right: "0", display: "flex", justifyContent: "center", padding: "0 5%" },
  inputContainer: {
    width: "100%",
    maxWidth: "1100px",
    background: "#1e293b",
    display: "flex",
    alignItems: "center",
    padding: "10px 24px",
    borderRadius: "18px",
    border: "1px solid #334155"
  },
  input: { flex: 1, border: "none", outline: "none", padding: "12px", background: "transparent", color: "#f8fafc" },
  iconBtn: { background: "none", border: "none", color: "#94a3b8", cursor: "pointer" },
  sendBtn: { background: "#3b82f6", color: "white", border: "none", width: "45px", height: "45px", borderRadius: "12px", cursor: "pointer" }
};