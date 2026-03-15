import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api";

function Header(props){
  const [char_, setChar] = useState("");
  const navigate = useNavigate();
  const shouldFocus = props.shouldFocused ?? props.ShouldFocused ?? false;

  function addChar(event){
    setChar(event.target.value);
  }

  async function searchProduct(e){
    e.preventDefault();

    try {
      const response = await api.post("/shop-products/search", { keyword: char_ });
      navigate("/searchproduct", { state: response.data });
    } catch (error) {
      console.log(error);
    }
  }

  return(
    <nav className="navbar navbar-expand-lg navbar-warning bg-warning header">
  <div className="container-fluid">
    <Link className="nbstyle" to="/"><h1 className="nbstyle2">Kingh-Enterprise</h1></Link>
    <button className="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link" aria-current="page" to="/">HOME</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/shop">SHOP</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/gallery">GALLERY</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/contact">CONTACT</Link>
        </li>
      </ul>
      {props.showSearchBar
      ?
      <form className="d-flex" onSubmit={searchProduct}>
        <input className="form-control me-2" type="search" value={char_} autoFocus={shouldFocus} onChange={addChar} placeholder="Search"/>
        <button type="submit" className="btn btn-outline-light btn-large">Search</button>
        <i className="bi bi-cart"></i>
      </form>
      :
      ""
      }
    </div>
  </div>
</nav>
  )
}

Header.defaultProps={
  shouldFocused: false,
  showSearchBar: true
}

export default Header;
