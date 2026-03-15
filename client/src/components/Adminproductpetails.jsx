import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { api, getAssetUrl } from "../lib/api";

function Adminproductpetails() {
  const location = useLocation();
  const { productid } = useParams();
  const [product, setProduct] = useState(location.state || null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/shop-products/${productid}`);
        setProduct(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    if (!productid || location.state) {
      return;
    }

    loadProduct();
  }, [location.state, productid]);

  if (!product) {
    return (
      <div className="container py-5">
        <h3 className="text-center text-warning">Loading product...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card mb-2">
        <div className="row">
          <div className="col-md-4">
            <img src={getAssetUrl(product.imgurl)} className="images p-1" alt={product.title} />
          </div>
          <div className="col-md-8 p-4">
            <h5 className="card-title text-warning fw-bold">{product.title}</h5>
            <h3 className="text-success">${product.price1} - ${product.price2}</h3>
            <p className="card-text">{product.desc}</p>
            <small>{product.title}</small>{" "}
            <select aria-label="Default select example">
              <option defaultValue>Options</option>
              <option value="1">{product.size1} Print Only</option>
              <option value="2">{product.size2} with Frame</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Adminproductpetails;
