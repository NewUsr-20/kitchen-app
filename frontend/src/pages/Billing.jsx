import { useState, useEffect } from "react";
import axios from "axios";

export default function Billing() {
  const [dishes, setDishes] = useState([]);
  const [billName, setBillName] = useState("");
  const [billDate, setBillDate] = useState("");
  
  // We store selections in a simple object: { breakfast: [], lunch: [], dinner: [] }
  const [selections, setSelections] = useState({ breakfast: [], lunch: [], dinner: [] });
  
  // Temporary state for the "Add" inputs
  const [currentSelection, setCurrentSelection] = useState({ meal: "breakfast", dishId: "", qty: "" });

  useEffect(() => {
    axios.get("http://localhost:8080/api/dishes").then(res => setDishes(res.data));
  }, []);

  const addToBill = () => {
    if(!currentSelection.dishId || !currentSelection.qty) return;
    
    const dish = dishes.find(d => d.id == currentSelection.dishId);
    const newItem = { ...dish, qty: currentSelection.qty };
    
    setSelections(prev => ({
      ...prev,
      [currentSelection.meal]: [...prev[currentSelection.meal], newItem]
    }));
  };

  const handleGenerateBill = () => {
    // 1. Combine breakfast, lunch, dinner into one list
    const allItems = [
      ...selections.breakfast,
      ...selections.lunch,
      ...selections.dinner
    ].map(item => ({
      dishId: item.id,
      quantity: parseInt(item.qty)
    }));

    if (allItems.length === 0) {
      alert("Please add items to the bill first!");
      return;
    }

    // 2. Prepare the data payload
    const payload = {
      billName: billName,
      date: billDate,
      items: allItems
    };

    // 3. Send to Backend
    axios.post("http://localhost:8080/api/billing", payload)
      .then(response => {
        alert("✅ Bill Generated! Stock has been reduced.");
        // Optional: Clear form here
        setSelections({ breakfast: [], lunch: [], dinner: [] });
      })
      .catch(error => {
        console.error(error);
        alert("❌ Error: " + (error.response?.data?.message || "Check console"));
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧾 Billing & Daily Menu</h2>
      
      {/* 1. BILL DETAILS */}
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Bill Name" value={billName} onChange={e => setBillName(e.target.value)} style={{ marginRight: "10px" }} />
        <input type="date" value={billDate} onChange={e => setBillDate(e.target.value)} />
      </div>

      {/* 2. ADD ITEMS */}
      <div style={{ background: "#e3f2fd", padding: "15px", marginBottom: "20px" }}>
        <h4>Add Item to Menu</h4>
        <select onChange={e => setCurrentSelection({...currentSelection, meal: e.target.value})}>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
        </select>

        <select onChange={e => setCurrentSelection({...currentSelection, dishId: e.target.value})} style={{ margin: "0 10px" }}>
          <option value="">Select Dish</option>
          {dishes.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>

        <input type="number" placeholder="Qty" onChange={e => setCurrentSelection({...currentSelection, qty: e.target.value})} style={{ width: "60px", marginRight: "10px" }} />
        
        <button onClick={addToBill}>Add</button>
      </div>

      {/* 3. PREVIEW BILL */}
      <div style={{ border: "1px solid #ccc", padding: "15px" }}>
        <h3>Bill Preview: {billName}</h3>
        <p>Date: {billDate}</p>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
          {["breakfast", "lunch", "dinner"].map(meal => (
            <div key={meal} style={{ background: "#fafafa", padding: "10px" }}>
              <h4 style={{ textTransform: "capitalize" }}>{meal}</h4>
              <ul>
                {selections[meal].map((item, idx) => (
                  <li key={idx}>{item.name} x {item.qty}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <button onClick={handleGenerateBill} style={{ marginTop: "20px", padding: "10px 20px", background: "green", color: "white", border: "none" }}>
          Generate Bill & Reduce Stock
        </button>
      </div>
    </div>
  );
}