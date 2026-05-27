import React, { useEffect, useState } from "react";
import { loadConfigFromFile } from "vite";

const Carrt = () => {


// const id = [1 , 2 , 3 , 4, 5 ] 

// for (const element of id) {
// // const productId = element

// // console.log(productId);


// }


useEffect( ()=>{
  cartProuct()
},[])

async function cartProuct() {
  try {
      
     const result = await fetch(`https://fakestoreapi.com/carts/1`);
      const data = await result.json();

      console.log(data);
      
    

  } catch (error) {
    console.log(error.message);
    
    
  }
  
}

  






  


// const result = products.filter((1) =  products.id  ===  1)

  return (
    <div className="m-33">
      <main className=" flex justify-center">
        <div className="w-11/12  h-dvh ml-5">
          <section className="bg-amber-400 h-50">
            <div>
              <p> Home Cart </p>
              <p></p>
            </div>
            <div>
              <figure></figure>
            </div>
          </section>

          <section>
            <div className="p-10">
              <table className="">
              <thead className="">
                <tr className="">
                  <th className="p-5 pr-50">Product</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">Quantity</th>
                  <th className="p-5">Subtotal</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                  <td>
                    <div className="flex ">
                      <figure>
                     
                      </figure>
                      <div>
                        <p></p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="pl-6">

                
                    </div>
                   
                  </td>
                  <td className="pl-3">
                    <div className="flex  gap-2 border-2  border-gray-200   justify-center items-center w-fit  rounded  ">
                      <button className="  px-2 py-1">-</button> <div className="">1</div> <button className=" px-2">+</button>
                    </div>
                  </td>
                   <td>
                    <div className="pl-5">{"total"}</div>
                  </td>
                </tr>
                </tbody>
                <tfoot>
                <tr>
                  <td></td>
                  <td></td>
                </tr>
                </tfoot>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Carrt;
