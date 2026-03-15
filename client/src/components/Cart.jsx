import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Shoppingsinglecart from "./Shoppingsinglecart";
import { addCartItem, getCartItems, removeCartItemByIndex } from "../lib/cartStorage";

function Cart() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartItems, setCartItems] = useState(() => getCartItems());

  useEffect(() => {
    if (!location.state?.title) {
      return;
    }

    const nextItems = addCartItem({
      title: location.state.title,
      price: location.state.price,
      imgurl: location.state.imgurl,
      qty: location.state.qty,
      size: location.state.size
    });

    setCartItems(nextItems);
    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate]);

  const subTotal = useMemo(
    () => cartItems.reduce((total, item) => total + Number(item.qty) * Number(item.price), 0),
    [cartItems]
  );

  function confirmOrder() {
    navigate("/confirmorder", {
      state: {
        subTotal,
        products: cartItems
      }
    });
  }

  return (
    <>
      <Header />
      <div className="card container mt-5 p-3">
        <div className="row text-white justify-content-center mb-2">
          <div className="col-2 bg-warning text-center">Image</div>
          <div className="col-2 bg-warning text-center">Product Name</div>
          <div className="col-2 bg-warning text-center">Unit Price</div>
          <div className="col-2 bg-warning text-center" style={{ marginLeft: "1px" }}>Quantity</div>
          <div className="col-3 bg-warning text-center" style={{ marginLeft: "1px" }}>Total</div>
        </div>

        <h3
          className="text-center p-5 text-danger"
          style={cartItems.length === 0 ? { visibility: "visible" } : { display: "none" }}
        >
          Cart is Empty please Add some product!
        </h3>

        {cartItems.map((item, index) => (
          <Shoppingsinglecart
            id={index}
            key={`${item.title}-${index}`}
            title={item.title}
            price={item.price}
            imgurl={item.imgurl}
            qty={item.qty}
            onRemove={() => {
              const nextItems = removeCartItemByIndex(index);
              setCartItems(nextItems);
            }}
          />
        ))}

        <div className="row text-white justify-content-center mb-1 mt-5">
          <div className="col-2"></div>
          <div className="col-4"></div>
          <div className="col-2 bg-warning" style={{ marginLeft: "1px" }}>Sub Total</div>
          <div className="col-3 bg-warning" style={{ marginLeft: "1px" }}>${subTotal}</div>
        </div>
        <div className="row text-white justify-content-center mb-1">
          <div className="col-2"></div>
          <div className="col-4"></div>
          <div className="col-2 bg-warning" style={{ marginLeft: "1px" }}>Total</div>
          <div className="col-3 bg-warning" style={{ marginLeft: "1px" }}>${subTotal}</div>
        </div>
        <hr />
        <div className="container">
          <div className="row" style={{ position: "relative" }}>
            <div className="col-6 text-start">
              <button
                className={cartItems.length === 0 ? "btn bg-warning text-white disabled" : "btn bg-warning text-white"}
                onClick={confirmOrder}
              >
                Confirm Order
              </button>
            </div>
            <div className="col-6 text-end">
              <button className="btn bg-warning text-white" onClick={() => navigate("/shop")}>
                Continue Shoping
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
