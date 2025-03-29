import React from "react";
import "./recommended.css";
import Buttons from "../components/Buttons";

const Recommended = ({ selected, handleClick }) => {
  return (
    <>
      <div>
        <h2 className="recommended-title">Recommended</h2>
        <div className="recommended-flex">
          <Buttons
            selected={selected}
            value=""
            title="All Products"
            handleClick={handleClick}
          />
          <Buttons
            selected={selected}
            value="Adidas"
            title="Adidas"
            handleClick={handleClick}
          />
          <Buttons
            selected={selected}
            value="Nike"
            title="Nike"
            handleClick={handleClick}
          />
          <Buttons
            selected={selected}
            value="Puma"
            title="Puma"
            handleClick={handleClick}
          />
          <Buttons
            selected={selected}
            value="Vans"
            title="Vans"
            handleClick={handleClick}
          />
        </div>
      </div>
    </>
  );
};

export default Recommended;
