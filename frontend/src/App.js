import React, { useState } from "react";
import { getItems, createItem, deleteItem, updateItem } from "./api";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  //get data from database to display
  const loadItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  //add new value to database
  const handleCreate = async () => {
    //check new value has value in name field
    if (name) {
      await createItem(name);
      setName("");
      loadItems();
    } 
  };

  //delete value from database
  const handleDelete = async (id) => {
    await deleteItem(id);
    loadItems();
  };

  //set value to update
  const startEditing = (item) => {
    setEditingId(item.id);
    setEditValue(item.name);
  };

  //update value in database
  const handleUpdate = async (id) => {
    await updateItem(id, editValue);
    setEditingId(null);
    setEditValue("");
    loadItems();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Items</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New item"
      />
      <button onClick={handleCreate}>Add</button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <button onClick={() => handleUpdate(item.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {item.name}
                <button onClick={() => startEditing(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;