const API_URL = process.env.REACT_APP_API_URL;

export const getItems = async () => {
    const response = await fetch(`${API_URL}/items`);
    return response.json();
};

export const createItem = async (name, quantity, price, category) => {
    const response = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name,
            quantity,
            price,
            category,
        }),
    });

    return response.json();
};

export const updateItem = async (id, { name, quantity, price, category }) => {
    const response = await fetch(`${API_URL}/items/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name,
            quantity,
            price,
            category,
        }),
    });

    return response.json();
};

export const deleteItem = async (id) => {
    await fetch(`${API_URL}/items/${id}`, {
        method: "DELETE",
    });
};