/* src/pages/AdminDashboard.jsx */
import React, { useEffect, useState } from "react";
import LogoutButton from "../components/LogoutButton";
import { getStores, deleteStore, getStats } from "../services/api";

const AdminDashboard = () => {
  const [stores, setStores] = useState([]);
  const [stats, setStats] = useState({
    users: 0,
    owners: 0,
    stores: 0,
    ratings: 0,
  });

  const fetchStores = async () => {
    try {
      const res = await getStores();
      setStores(res.data);
    } catch (err) {
      console.error("Failed to fetch stores", err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await getStats();
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch stats", err);
    }
  };

  useEffect(() => {
    fetchStores();
    fetchStats();
  }, []);

  const handleDeleteStore = async (storeId) => {
    if (!window.confirm("Are you sure you want to delete this store?")) return;
    try {
      await deleteStore(storeId);
      fetchStores();
    } catch (err) {
      console.error("Error deleting store", err);
    }
  };

  return (
    <div className="container">
      <LogoutButton />
      <h2>Admin Dashboard</h2>

      <div style={{ marginBottom: "1rem" }}>
        <p>
          <strong>Total Users:</strong> {stats.users}
        </p>
        <p>
          <strong>Total Store Owners:</strong> {stats.owners}
        </p>
        <p>
          <strong>Total Stores:</strong> {stats.stores}
        </p>
        <p>
          <strong>Total Ratings:</strong> {stats.ratings}
        </p>
      </div>

      <h3>All Stores</h3>
      {stores.length === 0 ? (
        <p>No stores found.</p>
      ) : (
        stores.map((store) => (
          <div
            key={store.id}
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              borderRadius: "6px",
              marginBottom: "1rem",
            }}
          >
            <h4>{store.name}</h4>
            <p>{store.address}</p>
            <p>Email: {store.email}</p>
            <p>Average Rating: {store.average_rating?.toFixed(2) || "0.00"}</p>
            <button
              onClick={() => handleDeleteStore(store.id)}
              style={{ backgroundColor: "#dc3545", color: "white" }}
            >
              Delete Store
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDashboard;
