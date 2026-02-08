import { useState, useEffect } from "react";
import axios from "axios";

export default function Ration() {
  const [ingredients, setIngredients] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", unit: "kg" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { loadData(); }, []);

  const loadData = () => {
    axios.get("http://localhost:8080/api/ingredients").then(res => setIngredients(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // If editingId is set, we could update, but for simplicity we will just save (backend handles update if ID exists)
    const payload = editingId ? { ...form, id: editingId } : form;
    
    axios.post("http://localhost:8080/api/ingredients", payload)
      .then(() => {
        loadData();
        setForm({ name: "", quantity: "", unit: "kg" });
        setEditingId(null);
      });
  };

  const handleDelete = (id) => {
    if(confirm("Delete this item?")) {
      axios.delete(`http://localhost:8080/api/ingredients/${id}`).then(() => loadData());
    }
  };

  const handleEdit = (item) => {
    setForm({ name: item.name, quantity: item.quantity, unit: item.unit });
    setEditingId(item.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 Ration Management</h2>
      
      {/* ADD/EDIT FORM */}
      <div style={{ background: "#f4f4f4", padding: "15px", marginBottom: "20px" }}>
        <form onSubmit={handleSubmit}>
          <input placeholder="Item Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input type="number" placeholder="Qty" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required style={{margin: "0 10px"}}/>
          <select value={form.unit} onChange={e => setForm({...form, unit: e.target.value})}>
            <option value="kg">kg</option>
            <option value="l">l</option>
            <option value="pcs">pcs</option>
          </select>
          <button type="submit" style={{marginLeft: "10px"}}>{editingId ? "Update" : "Add"}</button>
          {editingId && <button onClick={() => {setEditingId(null); setForm({name:"", quantity:"", unit:"kg"})}}>Cancel</button>}
        </form>
      </div>

      {/* TABLE */}
      <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr><th>Name</th><th>Qty</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {ingredients.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.quantity} {item.unit}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)} style={{color:"red", marginLeft:"5px"}}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}