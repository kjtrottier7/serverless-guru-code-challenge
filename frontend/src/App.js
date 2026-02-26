import React, { useState, useEffect } from "react";
import { getItems, createItem, deleteItem, updateItem } from "./api";

function App() {
  const [items, setItems] = useState([]);
  const [doCreateNewEntry, setDoCreateNewEntry] = useState(false)
  const [newName, setNewName] = useState("");
  const [newQuant, setNewQuant] = useState(0);
  const [newPrice, setNewPrice] = useState(0);
  const [newCat, setNewCat] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editNameValue, setEditNameValue] = useState("");
  const [editQuantValue, setEditQuantValue] = useState(0);
  const [editPriceValue, setEditPriceValue] = useState(0);
  const [editCatValue, setEditCatValue] = useState("");

  const CATEGORIES = ["Clothes","Electronics","Food","Furniture","General","Other"]

  //get data from database to display
  const loadItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  //load data on component mount
  useEffect(() => {
    loadItems();
  }, []);

  //add new value to database
  const handleCreate = async () => {
    //check new value has value in name field
    if (newName) {
      await createItem(newName, newQuant, newPrice, newCat);
      setNewName("");
      loadItems();
    } 
  };

  //delete value from database
  const handleDelete = async (id) => {
    await deleteItem(id);
    loadItems();
  };

  //helper function to set values needed for updating
  const setEditValue = (name, quantity, price, category) => {
    setEditNameValue(name)
    setEditQuantValue(quantity)
    setEditPriceValue(price)
    setEditCatValue(category)
  }

  //set value to update
  const startEditing = (item) => {
    setEditingId(item.id);
    setEditValue(item.name, item.quantity, item.price, item.category);
  };

  //update value in database
  const handleUpdate = async (id) => {
    await updateItem(id, {
      name: editNameValue, 
      quantity: editQuantValue, 
      price: editPriceValue, 
      category: editCatValue
    });

    setEditingId(null);
    setEditValue("", 0, 0, "");
    loadItems();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Items</h1>
      {doCreateNewEntry ? (
        <div>
          <label for="nameInput">New Item: </label>
          <input
            name="nameInput"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New Item"
          /><br/>
          <label for="quantInput">Quantity: </label>
          <input
            name="quantInput"
            value={newQuant}
            onChange={(e) => setNewQuant(e.target.value)}
            placeholder="0"
          /><br/>
          <label for="priceInput">Price - USD: </label>
          <input
            name="priceInput"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            placeholder="0.00"
          /><br/>
          <label for="catSelect">Category: </label>
          <select
            name="catSelect"
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            placeholder="Item Category"
          >
            <option value="" hidden>--Please choose a Category--</option>
            {CATEGORIES.map((cat) => (
              <option value={cat}>{cat}</option>
            ))}
          </select><br/>
          <button onClick={handleCreate}>Add</button>
          <button onClick={() => setDoCreateNewEntry(false)}>Cancel</button>
        </div>
      ): (
        <div>
          <button onClick={() => setDoCreateNewEntry(true)}>Create New Entry</button>
        </div>
      )}
      <table>
        <tbody>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Category</th>
            <th></th>
            <th></th>
          </tr>
          {items.map((item) => (
            <tr key={item.id}>
              {editingId === item.id ? (
                <>
                  <td>
                    <input
                      value={editNameValue}
                      onChange={(e) => setEditNameValue(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      value={editQuantValue}
                      onChange={(e) => setEditQuantValue(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      value={editPriceValue}
                      onChange={(e) => setEditPriceValue(e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      value={editCatValue}
                      onChange={(e) => setEditCatValue(e.target.value)}
                    >
                      {CATEGORIES.map((cat) => (
                        <option value={cat}>{cat}</option>
                      ))}
                    </select>
                  </td>
                  <td><button onClick={() => handleUpdate(item.id)}>Save</button></td>
                  <td><button onClick={() => setEditingId(null)}>Cancel</button></td>
                </>
              ) : (
                <>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>{item.category}</td>
                  <td><button onClick={() => startEditing(item)}>Edit</button></td>
                  <td><button onClick={() => handleDelete(item.id)}>Delete</button></td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;