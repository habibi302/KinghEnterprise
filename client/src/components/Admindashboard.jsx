import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Adminheader from "./Adminheader";

function Admindashboard() {
  const isLoggedIn = localStorage.getItem("admin_session") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <>
      <Adminheader />
      <div className="container-fluid py-3">
        <Outlet />
      </div>
    </>
  );
}

export default Admindashboard;

