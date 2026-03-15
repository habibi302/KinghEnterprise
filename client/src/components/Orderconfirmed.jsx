import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Orderconfirmed() {
  const location = useLocation();

  return (
    <div className="container py-5 text-center">
      <h1 className="text-warning mb-3">Order Confirmed</h1>
      <p>
        Thanks {location.state?.customerName || "there"}, your order has been placed successfully.
      </p>
      {location.state?.orderId ? <p>Order ID: {location.state.orderId}</p> : null}
      <Link to="/shop" className="btn btn-warning text-white mt-3">
        Back to Shop
      </Link>
    </div>
  );
}
