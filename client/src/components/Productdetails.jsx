import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Carticon from "./Carticon";
import Header from "./Header";
import { api, getAssetUrl } from "../lib/api";

function Productdetails() {
  const { productid } = useParams();
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/shop-products/${productid}`);
        setProduct(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    loadProduct();
  }, [productid]);

  const selectedPrice = useMemo(() => {
    if (!product || !selectedOption) {
      return "";
    }

    return selectedOption === "1" ? product.price1 : product.price2;
  }, [product, selectedOption]);

  const selectedSize = useMemo(() => {
    if (!product || !selectedOption) {
      return "";
    }

    return selectedOption === "1"
      ? `${product.size1} Print Only`
      : `${product.size2} With Frame`;
  }, [product, selectedOption]);

  function navigateToCart() {
    if (!product || !selectedOption) {
      return;
    }

    navigate("/checkout/cart", {
      state: {
        title: product.title,
        imgurl: product.imgurl,
        price: selectedPrice,
        qty: quantity,
        size: selectedSize
      }
    });
  }

  if (!product) {
    return (
      <>
        <Header />
        <div className="container py-5">
          <h3 className="text-center text-warning">Loading product...</h3>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="container">
        <div className="card m-5">
          <div className="row g-0">
            <div className="col-md-4 ">
              <img
                src={getAssetUrl(product.imgurl)}
                style={{ height: "10rem" }}
                className="images"
                alt={product.title}
              />
            </div>
            <div className="col-md-7 body ">
              <div className="card-body">
                <h5 className="card-title text-warning fw-bold ">{product.title}</h5>
                <h4 className="text-success">${product.price1}-${product.price2}</h4>
                <p className="card-text">{product.desc}</p>
                <small>{product.title}</small>{" "}
                <select
                  onChange={(event) => setSelectedOption(event.target.value)}
                  aria-label="Default select example"
                  value={selectedOption}
                >
                  <option value="">Choose an option</option>
                  <option value="1">{product.size1} Print Only</option>
                  <option value="2">{product.size2} with Frame</option>
                </select>
                <br /> <br />
                <input
                  className="number"
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  type="number"
                  min={1}
                  value={quantity}
                />
                <button
                  onClick={navigateToCart}
                  className={
                    selectedOption
                      ? "btn bg-warning text-white ms-2"
                      : "btn bg-warning text-white ms-2 disabled"
                  }
                >
                  Add To Cart
                </button>
                <br /> <br />
                <p className="title">
                  The product is already in your wishlist! <a href="/" className="ancor">Browse wishlist </a>
                </p>
                <br />
                <br />
                <p type="button" className="badge bg-warning text-wrap p-3" disabled>
                  SKU: <small>N/A</small>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Carticon />
    </>
  );
}

export default Productdetails;
