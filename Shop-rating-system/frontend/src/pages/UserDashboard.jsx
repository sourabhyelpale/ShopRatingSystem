/* src/pages/UserDashboard.jsx */
import React, { useEffect, useState } from "react";
import { getStores, submitRating, deleteStore } from "../services/api";
import LogoutButton from "../components/LogoutButton";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [ratingInput, setRatingInput] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchStores = async () => {
    try {
      const res = await getStores();
      setStores(res.data);
    } catch (err) {
      console.error("Failed to fetch stores", err);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRatingChange = (storeId, value) => {
    setRatingInput({ ...ratingInput, [storeId]: value });
  };

  const handleSubmitRating = async (storeId) => {
    const rating = parseInt(ratingInput[storeId]);
    if (!rating || rating < 1 || rating > 5) {
      alert("Rating must be a number from 1 to 5");
      return;
    }
    try {
      await submitRating({ store_id: storeId, rating });
      alert("Rating submitted");
      fetchStores();
    } catch (err) {
      console.error("Failed to submit rating", err);
    }
  };

  const handleDeleteStore = async (storeId) => {
    if (!window.confirm("Are you sure you want to delete this store?")) return;
    try {
      await deleteStore(storeId);
      alert("Store deleted");
      fetchStores();
    } catch (err) {
      console.error("Failed to delete store", err);
    }
  };

  return (
    <div className="container">
      <LogoutButton />
      <h2>Stores</h2>
      {stores.length === 0 ? (
        <p>No stores found.</p>
      ) : (
        stores.map((store) => (
          <div
            key={store.id}
            style={{
              marginBottom: "1.5rem",
              border: "1px solid #ddd",
              padding: "1rem",
              borderRadius: "6px",
            }}
          >
            <h3>{store.name}</h3>
            <p>
              <strong>Address:</strong> {store.address}
            </p>
            <p>
              <strong>Average Rating:</strong>{" "}
              {/* {store.average_rating?.toFixed(2) || "0.00"} */}
            </p>
            {user.role === "user" && (
              <>
                <label>Your Rating (1-5):</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={ratingInput[store.id] || ""}
                  onChange={(e) => handleRatingChange(store.id, e.target.value)}
                  placeholder="Give rating"
                />
                <button onClick={() => handleSubmitRating(store.id)}>
                  Submit
                </button>
              </>
            )}
            {(user.role === "admin" || user.role === "owner") && (
              <button
                onClick={() => handleDeleteStore(store.id)}
                style={{
                  marginTop: "1rem",
                  backgroundColor: "#dc3545",
                  color: "white",
                }}
              >
                Delete Store
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default UserDashboard;
