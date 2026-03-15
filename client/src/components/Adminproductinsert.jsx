import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";

function Adminproductinsert() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sizeOne, setSizeOne] = useState("");
  const [sizeTwo, setSizeTwo] = useState("");
  const [priceOne, setPriceOne] = useState("");
  const [priceTwo, setPriceTwo] = useState("");
  const [image, setImage] = useState(null);

  async function insertProduct() {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("desc", description);
    formData.append("size1", sizeOne);
    formData.append("price1", priceOne);
    formData.append("size2", sizeTwo);
    formData.append("price2", priceTwo);
    formData.append("productImage", image);

    try {
      await api.post("/shop-products", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      navigate("/admindashboard/products");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container p-5">
      <div className="row">
        <div className="col-lg-12">
          <div className="form-group">
            <div className="pt-5">
              <label htmlFor="titlesm" className="form-label">Title</label>
              <input className="form-control input-sm" onChange={(event) => setTitle(event.target.value)} value={title} id="titlesm" type="text" />
            </div>
            <div className="pt-2">
              <label htmlFor="textArea" className="form-label">Description</label>
              <textarea className="form-control" onChange={(event) => setDescription(event.target.value)} value={description} id="textArea" rows="3"></textarea>
            </div>
            <div className="pt-4">
              <div className="container p-0">
                <div className="row">
                  <div className="col-6">
                    <label className="form-label">Option 1:</label>
                    <br />
                    <label htmlFor="size1" className="form-label">Size</label>
                    <input className="form-control input-sm" id="size1" onChange={(event) => setSizeOne(event.target.value)} type="text" />
                    <label htmlFor="price1" className="form-label">Price</label>
                    <input className="form-control input-sm" id="price1" onChange={(event) => setPriceOne(event.target.value)} type="text" />
                  </div>

                  <div className="col-6">
                    <label className="form-label">Option 2:</label>
                    <br />
                    <label htmlFor="size2" className="form-label">Size</label>
                    <input className="form-control input-sm" id="size2" onChange={(event) => setSizeTwo(event.target.value)} type="text" />
                    <label htmlFor="price2" className="form-label">Price</label>
                    <input className="form-control input-sm" id="price2" onChange={(event) => setPriceTwo(event.target.value)} type="text" />
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <label className="form-label" htmlFor="formFile">Insert an Image</label>
              <input className="form-control input-sm" onChange={(event) => setImage(event.target.files[0])} type="file" id="formFile" />
            </div>
            <button className="btn btn-warning form-control mt-4 text-white btn-text-size" onClick={insertProduct}>
              Insert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Adminproductinsert;

