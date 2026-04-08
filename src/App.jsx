import React from "react";
import Chat from "./components/Chat"; // Ensure Chat.jsx is in the same folder

function App() {
  return (
    <div style={appStyles.app}>
      <Chat />
    </div>
  );
}

const appStyles = {
  app: {
    margin: 0,
    padding: 0,
    width: "100vw",
    height: "100vh",
    display: "block", 
    overflow: "hidden",
    backgroundColor: "#080b12" // Deep midnight to prevent white flashes
  }
};

export default App;