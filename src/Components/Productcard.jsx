import React, { useState } from "react";
import shoes from "../assets/shoes.png";
import Carrt from "./Carrt";

const Productcard = ({ data }) => {
  const [cartid, setCartid] = useState([]);

  const porductId = data.id;

  const cart = localStorage.setItem("Cart", cartid);
  const cartdata = localStorage.getItem("Cart");
  // console.log(cartdata);

  // console.log(porductId);

  function Cartid() {
    const Id = {
      Productid: data.id,
    };
  }

  return (
    <div>
      <div className=" w-49 h-80 rounded-lg   border-2 border-gray-200">
        <figure className=" bg-gray-200 rounded-t-lg w-48 h-40 flex items-center ">
          <img src={data.image} alt="" className=" h-30 px-14 " />
        </figure>

        <div className="px-2 py-2 ">
          <p className="text-sm font-semibold  truncate ">{data.title}</p>
          <p className="text-sm font-semibold">{data.rating.rate}</p>
          <p className="text-sm font-semibold">{data.price}</p>

          <button
            className="bg-indigo-600 text-white font-semibold w-45 py-2 rounded mt-13 text-xs"
            onClick={Cartid}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Productcard;
