import Chat from "./components/Chat";

function App() {
  return (
    <div style={styles.app}>
      <Chat />
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    backgroundColor: "#0f172a", // dark blue
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif"
  }
};

export default App;