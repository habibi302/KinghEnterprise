import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Adminheader() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("admin_session");
    navigate("/admin");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-warning bg-warning navbar-fixed-top header">
      <div className="container-fluid">
        <Link className="nbstyle" to="/admindashboard/orders">
          <h1 className="nbstyle2">Kingh-Enterprise</h1>
        </Link>
        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <h1 className="ms-5 me-5 text-white">Admin Panel</h1>
            </li>
            <li className="nav-item">
              <Link className="nav-link" aria-current="page" to="/admindashboard/orders">
                ORDERS
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" aria-current="page" to="/admindashboard/products">
                PRODUCTS
              </Link>
            </li>
          </ul>
          <button type="button" className="btn btn-outline-light" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Adminheader;

