/* src/pages/StoreOwnerDashboard.jsx */
import React, { useEffect, useState } from "react";
import LogoutButton from "../components/LogoutButton";
import { addStore, deleteStore, getStores } from "../services/api";

const StoreOwnerDashboard = () => {
  const [form, setForm] = useState({ name: "", address: "", email: "" });
  const [stores, setStores] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchMyStores = async () => {
    try {
      const res = await getStores();
      const myStores = res.data.filter((s) => s.owner_id === user.id);
      setStores(myStores);
    } catch (err) {
      console.error("Failed to load stores", err);
    }
  };

  useEffect(() => {
    fetchMyStores();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await addStore(form);
      alert("Store added");
      setForm({ name: "", address: "", email: "" });
      fetchMyStores();
    } catch (err) {
      alert("Failed to add store");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this store?")) return;
    try {
      await deleteStore(id);
      fetchMyStores();
    } catch (err) {
      console.error("Error deleting store");
    }
  };

  return (
    <div className="container">
      <LogoutButton />
      <h2>Store Owner Dashboard</h2>

      <h3>Add Store</h3>
      <form onSubmit={handleAddStore}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Store Name"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Contact Email"
          required
        />
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
          required
        />
        <button type="submit">Add Store</button>
      </form>

      <h3>Your Stores</h3>
      {stores.length === 0 ? (
        <p>No stores yet.</p>
      ) : (
        stores.map((store) => (
          <div
            key={store.id}
            style={{
              border: "1px solid #ccc",
              marginBottom: "1rem",
              padding: "1rem",
            }}
          >
            <h4>{store.name}</h4>
            <p>{store.address}</p>
            <p>Average Rating: {store.average_rating?.toFixed(2) || "0.00"}</p>
            <button
              onClick={() => handleDelete(store.id)}
              style={{ backgroundColor: "#dc3545", color: "white" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default StoreOwnerDashboard;
