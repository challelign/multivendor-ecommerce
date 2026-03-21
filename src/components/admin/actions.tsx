"use client";

import React from "react";

type AdminActionsProps = {
  onLogout?: () => void;
};

const AdminActions: React.FC<AdminActionsProps> = ({ onLogout }) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
      return;
    }

    // Fallback: simple redirect – adjust path to match your app
    window.location.href = "/logout";
  };

  const handleAlert = () => {
    alert("Hello");
  };

  return (
    <div className="admin-actions">
      <button type="button" onClick={handleAlert}>
        Notification alert
      </button>
      <button type="button" onClick={handleLogout}>
        Log out
      </button>
    </div>
  );
};

export default AdminActions;
