import React, { useState, useEffect } from "react";
import { getItems, createItem, deleteItem, updateItem } from "./api";
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [doCreateNewEntry, setDoCreateNewEntry] = useState(false)
  const [newName, setNewName] = useState("");
  const [newQuant, setNewQuant] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCat, setNewCat] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editNameValue, setEditNameValue] = useState("");
  const [editQuantValue, setEditQuantValue] = useState(0);
  const [editPriceValue, setEditPriceValue] = useState(0);
  const [editCatValue, setEditCatValue] = useState("");

  const CATEGORIES = ["Clothes","Electronics","Food","Furniture","General","Other"];

  //get data from database to display
  const loadItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  //load data on component mount
  useEffect(() => {
    loadItems();
  }, []);

  //set values to default empty ones
  const setDefault = () => {
    setNewName("");
    setNewQuant("");
    setNewPrice("");
    setNewCat("");
  }

  //add new value to database
  const handleCreate = async () => {
    //check new value has value in name field
    if (newName) {
      await createItem(newName, newQuant, newPrice, newCat);
      setDefault();
      loadItems();
    } 
  };

  //reset values to default 
  const handleNewItemCancel= () => {
    setDoCreateNewEntry(false);
    setDefault();
  }

  //delete value from database
  const handleDelete = async (id) => {
    //prompt verification of deletion
    if(window.confirm("Are you sure you want to Delete?")){
      await deleteItem(id);
      loadItems();
    }
  };

  //helper function to set values needed for updating
  const setEditValue = (name, quantity, price, category) => {
    setEditNameValue(name);
    setEditQuantValue(quantity);
    setEditPriceValue(price);
    setEditCatValue(category);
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
    <div id="app-main-div-container">
      <h1 id="app-title">Inventory Tracker</h1>
      {doCreateNewEntry ? (
        <div>
          <label>New Item: </label>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New Item"
          /><br/>
          <label>Quantity: </label>
          <input
            value={newQuant}
            type="number"
            onChange={(e) => setNewQuant(e.target.value)}
            placeholder="0"
          /><br/>
          <label>Price - USD: </label>
          <input
            value={newPrice}
            type="number"
            onChange={(e) => setNewPrice(e.target.value)}
            placeholder="0.00"
          /><br/>
          <label>Category: </label>
          <select
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            placeholder="Item Category"
          >
            <option value="" key={0} hidden>--Please choose a Category--</option>
            {CATEGORIES.map((cat, idx) => (
              <option value={cat} key={idx+1}>{cat}</option>
            ))}
          </select><br/>
          <button onClick={handleCreate}>Add</button>
          <button onClick={handleNewItemCancel}>Close</button>
        </div>
      ): (
        <div>
          <button onClick={() => setDoCreateNewEntry(true)}>Create New Entry</button>
        </div>
      )}
      <table class="app-table">
        <tbody class="app-table-body">
          <tr class="app-table-row">
            <th class="app-table-name-column">Item</th>
            <th class="app-table-quantity-column">Quantity</th>
            <th class="app-table-price-column">Price</th>
            <th class="app-table-category-column">Category</th>
            <th class="app-table-edit-column"></th>
          </tr>
          {items.map((item) => (
            <>
              {editingId === item.id ? (
                <React.Fragment key={item.id}>
                  <tr>
                    <td>
                      <input
                        value={editNameValue}
                        onChange={(e) => setEditNameValue(e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        value={editQuantValue}
                        type="number"
                        onChange={(e) => setEditQuantValue(e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        value={editPriceValue}
                        type="number"
                        onChange={(e) => setEditPriceValue(e.target.value)}
                      />
                    </td>
                    <td>
                      <select
                        value={editCatValue}
                        onChange={(e) => setEditCatValue(e.target.value)}
                      >
                        {CATEGORIES.map((cat, idx) => (
                          <option value={cat} key={idx+1}>{cat}</option>
                        ))}
                      </select>
                    </td>
                    <td class="app-table-edit-column"><button class="app-table-edit-btn" onClick={() => setEditingId(null)}>Cancel</button></td>
                  </tr>
                  <tr>
                    <td><button onClick={() => handleUpdate(item.id)}>Save</button></td>
                    <td><button onClick={() => handleDelete(item.id)}>Delete</button></td>
                  </tr>
                </React.Fragment>
              ) : (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>{item.category}</td>
                  <td class="app-table-edit-column"><button class="app-table-edit-btn" onClick={() => startEditing(item)}>Edit</button></td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;