import React from "react";
import "./products.css";

const Products = ({result}) => {
  return (
    <div>
      <section className="card-container">
        {result}
      </section>
    </div>
  );
};

export default Products;
