import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ 
      background: "#333", 
      padding: "1rem 2rem", // Vertical padding 1rem, Horizontal 2rem
      color: "white", 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center",
      width: "100%",        // Force full width
      boxSizing: "border-box" // Ensures padding doesn't break width
    }}>
      <h2 style={{ margin: 0 }}>🥡 Kitchen App</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "1.1rem" }}>Ration</Link>
        <Link to="/dishes" style={{ color: "white", textDecoration: "none", fontSize: "1.1rem" }}>Dishes</Link>
        <Link to="/billing" style={{ color: "white", textDecoration: "none", fontSize: "1.1rem" }}>Billing</Link>
      </div>
    </nav>
  );
}