import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Admindashboard from "./components/Admindashboard";
import Adminlogin from "./components/Adminlogin";
import Adminorders from "./components/Adminorders";
import Adminproduct from "./components/Adminproduct";
import Adminproductinsert from "./components/Adminproductinsert";
import Adminproductpetails from "./components/Adminproductpetails";
import Cart from "./components/Cart";
import Contact from "./components/Contact";
import Gallery from "./components/Gallery";
import Home from "./components/Home";
import Order from "./components/Order";
import Orderconfirmed from "./components/Orderconfirmed";
import Payment from "./components/Payment/Payment";
import Productdetails from "./components/Productdetails";
import SearchProduct from "./components/SearchProduct";
import Shop from "./components/Shop";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Adminlogin />} />
        <Route path="/admindashboard" element={<Admindashboard />}>
          <Route path="orders" element={<Adminorders />} />
          <Route path="products" element={<Adminproduct />} />
          <Route
            path="products/productdetails/:productid"
            element={<Adminproductpetails />}
          />
          <Route
            path="products/adminproductinsert"
            element={<Adminproductinsert />}
          />
        </Route>
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/product/:productid" element={<Productdetails />} />
        <Route path="/checkout/cart" element={<Cart />} />
        <Route path="/confirmorder" element={<Order />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Payment />} />
        <Route path="/orderconfirmed" element={<Orderconfirmed />} />
        <Route path="/searchproduct" element={<SearchProduct />} />
        <Route path="*" element={<h1>404 Not Found!</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
