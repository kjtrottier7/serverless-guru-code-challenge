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
        <div className="creation-table-container">
          <table>
            <tbody>
              <tr>
                <td className="creation-table-label-cell">New Item: </td>
                <td className="app-table-interaction-cell creation-table-input-cell">
                  <input
                    value={newName}
                    className="app-table-inputs"
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="New Item"
                  />
                </td>
              </tr>
              <tr>
                <td>Quantity: </td>
                <td className="app-table-interaction-cell">
                  <input
                    value={newQuant}
                    type="number"
                    className="app-table-inputs"
                    onChange={(e) => setNewQuant(e.target.value)}
                    placeholder="0"
                  />
                </td>
              </tr>
              <tr>
                <td>Price - USD: </td>
                <td className="app-table-interaction-cell">
                  <input
                    value={newPrice}
                    type="number"
                    className="app-table-inputs"
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="0.00"
                  />
                </td>
              </tr>
              <tr>
                <td>Category: </td>
                <td className="app-table-interaction-cell">
                  <select
                    value={newCat}
                    className="app-table-inputs"
                    onChange={(e) => setNewCat(e.target.value)}
                    placeholder="Item Category"
                  >
                    <option value="" key={0} hidden>--Please choose a Category--</option>
                    {CATEGORIES.map((cat, idx) => (
                      <option value={cat} key={idx+1}>{cat}</option>
                    ))}
                  </select>
                </td>
              </tr>
              <tr>
                <td className="creation-table-btn-cell" colSpan={2}>
                  <div className="creation-table-btn-container">
                    <button className="app-table-secondary-btn" onClick={handleNewItemCancel}>Close</button>
                    <button className="app-table-secondary-btn" onClick={handleCreate}>Add</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ): (
        <div className="creation-table-open-container">
          <button className="creation-table-open-btn" onClick={() => setDoCreateNewEntry(true)}>Create New Entry</button>
        </div>
      )}
      <table>
        <tbody>
          <tr>
            <th className="app-table-name-cell">Item</th>
            <th className="app-table-quantity-cell">Quantity</th>
            <th className="app-table-price-cell">Price (USD)</th>
            <th className="app-table-category-cell">Category</th>
            <th className="app-table-interaction-cell"></th>
          </tr>
          {items.map((item) => (
            <>
              {editingId === item.id ? (
                <React.Fragment key={item.id}>
                  <tr>
                    <td className="app-table-interaction-cell">
                      <input
                        value={editNameValue}
                        className="app-table-inputs"
                        onChange={(e) => setEditNameValue(e.target.value)}
                      />
                    </td>
                    <td className="app-table-interaction-cell">
                      <input
                        value={editQuantValue}
                        type="number"
                        className="app-table-inputs"
                        onChange={(e) => setEditQuantValue(e.target.value)}
                      />
                    </td>
                    <td className="app-table-interaction-cell">
                      <input
                        value={editPriceValue}
                        type="number"
                        className="app-table-inputs"
                        onChange={(e) => setEditPriceValue(e.target.value)}
                      />
                    </td>
                    <td className="app-table-interaction-cell">
                      <select
                        value={editCatValue}
                        className="app-table-inputs"
                        onChange={(e) => setEditCatValue(e.target.value)}
                      >
                        {CATEGORIES.map((cat, idx) => (
                          <option value={cat} key={idx+1}>{cat}</option>
                        ))}
                      </select>
                    </td>
                    <td className="app-table-interaction-cell"><button className="app-table-btn" onClick={() => setEditingId(null)}>Cancel</button></td>
                  </tr>
                  <tr>
                    <td className="app-table-btn-cell" colSpan={5}>
                      <div className="app-table-btn-container">
                        <button className="app-table-secondary-btn" onClick={() => handleUpdate(item.id)}>Save</button>
                        <button className="app-table-secondary-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              ) : (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price}</td>
                  <td>{item.category}</td>
                  <td className="app-table-interaction-cell"><button className="app-table-btn" onClick={() => startEditing(item)}>Edit</button></td>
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