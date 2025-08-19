import React from "react";
import { useNavigate } from "react-router-dom";

const LogoutButton = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };
  return (
    <button
      onClick={handleLogout}
      style={{ backgroundColor: "#dc3545", color: "white" }}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
