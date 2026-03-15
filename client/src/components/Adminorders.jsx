import React, { useEffect, useState } from "react";
import { api } from "../lib/api";

function Adminorders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function loadOrders() {
      try {
        const response = await api.get("/orders");
        setOrders(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    loadOrders();
  }, []);

  return (
    <div className="container mt-3">
      <h2>Orders</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Total</th>
            <th>Items</th>
            <th>Placed</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={order._id || index}>
              <td>{order.name}</td>
              <td>${order.total || order.subTotal || 0}</td>
              <td>{order.orderedProduct?.length || 0}</td>
              <td>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 ? <p className="text-muted">No orders have been placed yet.</p> : null}
    </div>
  );
}

export default Adminorders;

