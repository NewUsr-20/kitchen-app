import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Ration from "./pages/Ration";
import Dishes from "./pages/Dishes";
import Billing from "./pages/Billing";
import "./App.css"; // Ensure CSS is imported

function App() {
  return (
    <div style={{ width: "100%", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* 1. Navbar takes full width because it's outside the container */}
      <Navbar />

      {/* 2. Content Container: This keeps your forms centered and readable */}
      <div style={{ 
        maxWidth: "1200px", 
        margin: "0 auto", 
        width: "100%", 
        padding: "20px", 
        flex: 1 
      }}>
        <Routes>
          <Route path="/" element={<Ration />} />
          <Route path="/dishes" element={<Dishes />} />
          <Route path="/billing" element={<Billing />} />
        </Routes>
      </div>
    
    </div>
  );
}

export default App;