import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Product.css";

const Product = () => {
  const [data, setdata] = useState([]);
  const [input, setinput] = useState("");

  async function fetchAllProducts() {
    let api = await axios.get("https://dummyjson.com/products");
    setdata(api.data.products);
  }

  async function fetchdata() {
    let api = await axios.get(
      `https://dummyjson.com/products/search?q=${input}`,
    );
    let finaldata = api.data.products;
    setdata(finaldata);
  }
  useEffect(() => {
    if (input) {
      fetchdata();
    }
    // else{
    //     setdata("")
    // }
  }, [input]);

  useEffect(() => {
    fetchAllProducts();
  }, [input]);

  return (
    <div className="container1">
      <h1 className="title">E-COMMERCE WEBSITE</h1>
      <div className="search">
        <input
          id="sein"
          type="text"
          placeholder="Search product"
          onChange={(e) => {
            setinput(e.target.value);
          }}
        ></input>
        <p></p>
        <div className="container">
          {data.map((item, index) => {
            const { title, description, price, discountPercentage, thumbnail } =
              item;
            return (
              <>
                <div className="productlist">
                  <img className="imagee" src={thumbnail} />
                  <h1>{title}</h1>
                  <h4>{description}</h4>
                  <h2>Price:{price}</h2>
                  <h2>Discount:{discountPercentage}</h2>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Product;
