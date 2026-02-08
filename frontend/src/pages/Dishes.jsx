import { useState, useEffect } from "react";
import axios from "axios";

export default function Dishes() {
  const [dishes, setDishes] = useState([]);
  const [ingredients, setIngredients] = useState([]); // Needed for dropdown
  const [recipes, setRecipes] = useState([]); // Needed to show what's in a dish
  
  const [dishForm, setDishForm] = useState({ name: "", price: "" });
  
  // Recipe Form
  const [selectedDishId, setSelectedDishId] = useState(null);
  const [recipeForm, setRecipeForm] = useState({ ingredientId: "", quantity: "" });

  useEffect(() => { loadData(); }, []);

  const loadData = () => {
    axios.get("http://localhost:8080/api/dishes").then(res => setDishes(res.data));
    axios.get("http://localhost:8080/api/ingredients").then(res => setIngredients(res.data));
    axios.get("http://localhost:8080/api/recipes").then(res => setRecipes(res.data));
  };

  const handleDishSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/dishes", dishForm).then(() => {
      loadData();
      setDishForm({ name: "", price: "" });
    });
  };

  const handleDeleteDish = (id) => {
    if(confirm("Delete this dish?")) {
      axios.delete(`http://localhost:8080/api/dishes/${id}`).then(() => loadData());
    }
  };

  const handleAddIngredient = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/recipes", {
      dishId: selectedDishId,
      ingredientId: recipeForm.ingredientId,
      requiredQuantity: recipeForm.quantity
    }).then(() => {
      loadData();
      setRecipeForm({ ingredientId: "", quantity: "" });
    });
  };

  // Helper to get ingredients for a specific dish
  const getDishIngredients = (dishId) => recipes.filter(r => r.dish?.id === dishId);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🍛 Dishes & Recipes</h2>
      
      {/* 1. CREATE DISH */}
      <div style={{ background: "#e8f5e9", padding: "10px", marginBottom: "20px" }}>
        <h4>Add New Dish</h4>
        <form onSubmit={handleDishSubmit}>
          <input placeholder="Dish Name" value={dishForm.name} onChange={e => setDishForm({...dishForm, name: e.target.value})} required />
          <input placeholder="Price" type="number" value={dishForm.price} onChange={e => setDishForm({...dishForm, price: e.target.value})} required style={{margin: "0 10px"}} />
          <button type="submit">Create Dish</button>
        </form>
      </div>

      {/* 2. LIST DISHES */}
      <div>
        {dishes.map(dish => (
          <div key={dish.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3>{dish.name} (${dish.price})</h3>
              <button onClick={() => handleDeleteDish(dish.id)} style={{ color: "red" }}>Delete Dish</button>
            </div>
            
            {/* INGREDIENTS LIST */}
            <div style={{ marginLeft: "20px", fontSize: "0.9em", color: "#555" }}>
              <strong>Ingredients:</strong>
              <ul>
                {getDishIngredients(dish.id).map(r => (
                  <li key={r.id}>{r.ingredient?.name} - {r.requiredQuantity} {r.ingredient?.unit}</li>
                ))}
              </ul>
              
              {/* ADD INGREDIENT FORM (Inline) */}
              <button onClick={() => setSelectedDishId(dish.id === selectedDishId ? null : dish.id)}>
                {selectedDishId === dish.id ? "Close" : "+ Add Ingredient"}
              </button>
              
              {selectedDishId === dish.id && (
                <form onSubmit={handleAddIngredient} style={{ marginTop: "10px", background: "#eee", padding: "5px" }}>
                  <select onChange={e => setRecipeForm({...recipeForm, ingredientId: e.target.value})} required>
                    <option value="">Select Item</option>
                    {ingredients.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                  </select>
                  <input placeholder="Qty" value={recipeForm.quantity} onChange={e => setRecipeForm({...recipeForm, quantity: e.target.value})} required style={{width: "60px", margin: "0 5px"}} />
                  <button type="submit">Save</button>
                </form>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}