import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";

function Adminproduct() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get("/shop-products");
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    loadProducts();
  }, []);

  return (
    <>
      <button
        className="add-product-button"
        onClick={() => navigate("/admindashboard/products/adminproductinsert")}
      >
        <h1 className="text-white">+</h1>
      </button>
      <div className="container mt-3">
        <h2>Products</h2>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Price Range</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product._id || index}>
                <td>{product.title}</td>
                <td>${product.price1} - ${product.price2}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-warning text-white"
                    onClick={() =>
                      navigate(`/admindashboard/products/productdetails/${product._id}`, {
                        state: product
                      })
                    }
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Adminproduct;

