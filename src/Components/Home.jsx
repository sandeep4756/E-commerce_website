import React from "react";
import Homeimg from "../assets/hoemimage.png";
import men from "../assets/menFasion.png";
import watch from "../assets/Watch.png";
import bag from "../assets/Bag.png";
import crown from "../assets/crown.png";
import headphone from "../assets/headphone.png";
import furniture from "../assets/furniture.png";
import beauty from "../assets/beauty.webp";
import basketball from "../assets/basketball.png";
import shoes from "../assets/shoes.png";
import Productcard from "./Productcard";
const Home = ({products}) => {


// console.log(products);
  return (
    <div className="m-33">
      <main className=" flex justify-center">
        <div className="w-6xl ">
          <section className="flex flex-col   items-center    ">
            <img src={Homeimg} alt="" className="w-6xl rounded-3xl " />
            <div className="relative bottom-20  w-5xl h-fit bg-white rounded-2xl shadow-md mt-8">
              <ul className="flex gap-15 p-5 items-center">
                <li className="text-xs flex items-center gap-1">
                  <div className="bg-purple-300 p-2 rounded-3xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#8C1AF6"
                    >
                      <path d="M155-195q-35-35-35-85H40v-440q0-33 23.5-56.5T120-800h560v160h120l120 160v200h-80q0 50-35 85t-85 35q-50 0-85-35t-35-85H360q0 50-35 85t-85 35q-50 0-85-35Zm113.5-56.5Q280-263 280-280t-11.5-28.5Q257-320 240-320t-28.5 11.5Q200-297 200-280t11.5 28.5Q223-240 240-240t28.5-11.5ZM120-360h32q17-18 39-29t49-11q27 0 49 11t39 29h272v-360H120v360Zm628.5 108.5Q760-263 760-280t-11.5-28.5Q737-320 720-320t-28.5 11.5Q680-297 680-280t11.5 28.5Q703-240 720-240t28.5-11.5ZM680-440h170l-90-120h-80v120ZM360-540Z" />
                    </svg>
                  </div>
                  <p>
                    free Shipping <br />{" "}
                    <span className="text-gray-500"> On order over 500 </span>
                  </p>
                </li>
                <li className="text-xs flex items-center gap-1 ">
                  <div className="bg-blue-300 p-2 rounded-3xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#0000F5"
                    >
                      <path d="M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z" />
                    </svg>
                  </div>
                  <p className="text-gray-500">
                    {" "}
                    <span className="font-bold text-black">
                      Easy Returns{" "}
                    </span>{" "}
                    <br /> 30 day return policy
                  </p>
                  <p></p>
                </li>
                <li className="text-xs flex items-center gap-1">
                  <div className="bg-green-400 p-2 rounded-3xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#75FB4C"
                    >
                      <path d="M480-80q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z" />
                    </svg>
                  </div>
                  <p>100% secure checkout</p>
                </li>
                <li className="text-xs flex items-center gap-1">
                  <div className="bg-red-300 p-2 rounded-3xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#EA3323"
                    >
                      <path d="M440-120v-80h320v-284q0-117-81.5-198.5T480-764q-117 0-198.5 81.5T200-484v244h-40q-33 0-56.5-23.5T80-320v-80q0-21 10.5-39.5T120-469l3-53q8-68 39.5-126t79-101q47.5-43 109-67T480-840q68 0 129 24t109 66.5Q766-707 797-649t40 126l3 52q19 9 29.5 27t10.5 38v92q0 20-10.5 38T840-249v49q0 33-23.5 56.5T760-120H440ZM331.5-411.5Q320-423 320-440t11.5-28.5Q343-480 360-480t28.5 11.5Q400-457 400-440t-11.5 28.5Q377-400 360-400t-28.5-11.5Zm240 0Q560-423 560-440t11.5-28.5Q583-480 600-480t28.5 11.5Q640-457 640-440t-11.5 28.5Q617-400 600-400t-28.5-11.5ZM241-462q-7-106 64-182t177-76q89 0 156.5 56.5T720-519q-91-1-167.5-49T435-698q-16 80-67.5 142.5T241-462Z" />
                    </svg>
                  </div>
                  <p>Dedicated support</p>
                </li>
                <li className="text-xs flex items-center gap-1">
                  <div className="bg-yellow-300 p-2 rounded-3xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#FFFF55"
                    >
                      <path d="m387-412 35-114-92-74h114l36-112 36 112h114l-93 74 35 114-92-71-93 71ZM240-40v-309q-38-42-59-96t-21-115q0-134 93-227t227-93q134 0 227 93t93 227q0 61-21 115t-59 96v309l-240-80-240 80Zm410-350q70-70 70-170t-70-170q-70-70-170-70t-170 70q-70 70-70 170t70 170q70 70 170 70t170-70ZM320-159l160-41 160 41v-124q-35 20-75.5 31.5T480-240q-44 0-84.5-11.5T320-283v124Zm160-62Z" />
                    </svg>
                  </div>
                  <p>Pemium products</p>
                </li>
              </ul>
            </div>
          </section>

          <section className="  flex justify-center  ml-12">
             <div className="w-7xl">

            <h1 className="text-lg font-bold p-3 px-0 ">Shop by Category</h1>
            <ul className="flex justify-center gap-6">
              <li>
               
                <div className=" w-50  ">
                  <figure className="p-3 bg-amber-300 rounded-t-lg  h-55">
                    <img src={men} alt="" className="w-45 " />
                  </figure>

                  <div className="flex justify-between bg-yellow-200 rounded-b-lg p-3 text-xs py-5">
                    <p>
                      <span className="font-bold">Men's Fasion</span> <br />{" "}
                      items
                    </p>

                    <button className="bg-white w-fit h-fit p-1  rounded-full mt-3  ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="16px"
                        viewBox="0 -960 960 960"
                        width="16px"
                        fill="#FFFF55"
                      >
                        <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
              <li>
               
                <div className=" w-50  h-fit ">
                  <figure className="p-3 bg-amber-300 rounded-t-lg  h-55">
                    <img src={men} alt="" className="w-45 " />
                  </figure>

                  <div className="flex justify-between bg-yellow-200 rounded-b-lg p-3 text-xs py-5">
                    <p>
                      <span className="font-bold">Men's Fasion</span> <br />{" "}
                      items
                    </p>

                    <button className="bg-white w-fit h-fit p-1  rounded-full mt-3  ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="16px"
                        viewBox="0 -960 960 960"
                        width="16px"
                        fill="#FFFF55"
                      >
                        <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
              <li>
                <div className=" w-50  h-fit ">
                  <figure className="px-7 py-2 bg-cyan-200 rounded-t-lg  h-55">
                    <img src={headphone} alt="" className="w-40 pt-4  " />
                  </figure>

                  <div className="flex justify-between bg-cyan-100 rounded-b-lg p-3 text-xs py-5">
                    <p>
                      <span className="font-bold">Electronics</span> <br />{" "}
                      items
                    </p>

                    <button className="bg-white w-fit h-fit p-1  rounded-full mt-3  ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="16px"
                        viewBox="0 -960 960 960"
                        width="16px"
                        fill="#FFFF55"
                      >
                        <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
              <li>
                <div className=" w-50  h-fit ">
                  <figure className="px-4 py-6   bg-purple-300 rounded-t-lg  h-55">
                    <img src={furniture} alt="" className="w-40 pt-4 " />
                  </figure>

                  <div className="flex justify-between bg-purple-400 rounded-b-lg p-3 text-xs py-5">
                    <p>
                      <span className="font-bold">Home & Living</span> <br />{" "}
                      items
                    </p>

                    <button className="bg-white w-fit h-fit p-1  rounded-full mt-3  ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="16px"
                        viewBox="0 -960 960 960"
                        width="16px"
                        fill="#FFFF55"
                      >
                        <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
              <li>
                <div className=" w-50  h-fit ">
                  <figure className="px-7 py-6 bg-sky-200 rounded-t-lg  h-55">
                    <img src={beauty} alt="" className="w-40 pt-4 " />
                  </figure>

                  <div className="flex justify-between bg-sky-300 rounded-b-lg p-3 text-xs py-5">
                    <p>
                      <span className="font-bold">Beauty</span> <br />
                      items
                    </p>

                    <button className="bg-white w-fit h-fit p-1  rounded-full mt-3  ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="16px"
                        viewBox="0 -960 960 960"
                        width="16px"
                        fill="#FFFF55"
                      >
                        <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
              <li>
              
                <div className=" w-50 h-fit ">
                  <figure className="p-4   bg-orange-200 rounded-t-lg  h-55">
                    <img src={basketball} alt="" className="w-40 pt-4   " />
                  </figure>

                  <div className="flex justify-between bg-orange-300 rounded-b-lg p-3 text-xs py-5">
                    <p>
                      <span className="font-bold">Sports</span> <br /> items
                    </p>

                    <button className="bg-white w-fit h-fit p-1  rounded-full mt-3  ">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="16px"
                        viewBox="0 -960 960 960"
                        width="16px"
                        fill="#FFFF55"
                      >
                        <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </li>
            </ul>
             </div>
          </section>

          <section className="flex justify-center mt-10 ml-10">
            <ul className="flex gap-10">
              <li>
                <div className="bg-blue-950 w-100 h-60 flex items-center  rounded-2xl">
                  <div className="px-4">
                    <p className="text-sm  text-white py-2">Deal of the Day</p>
                    <p className="text-sm  text-white">
                      Special discount on <br /> selected items
                    </p>
                    <span className="text-2xl text-amber-300 font-semibold">
                      Up to 60% Off
                    </span>

                    <button className="text-white bg-pink-500 p-1 rounded my-2 text-sm font-semibold ">
                      Shop now
                    </button>
                  </div>
                  <div>
                    <img src={watch} alt="" className="w-50" />
                  </div>
                </div>
              </li>
              <li>
                <div className="bg-cyan-500  w-100 h-60 flex items-center  rounded-2xl">
                  <div className="px-4">
                    <span className="text-sm text-amber-300 font-bold ">
                      new Arrivals
                    </span>
                    <p className="text-sm  text-white py-2 font-semibold">
                      Check out our latest
                    </p>
                    <p className="text-sm  text-white font-semibold">
                      Products just for you
                    </p>

                    <button className="text-white bg-violet-800 p-1 rounded my-2 text-sm  font-semibold">
                      Shop now
                    </button>
                  </div>
                  <div>
                    <img src={bag} alt="" className="w-50 pl-4" />
                  </div>
                </div>
              </li>
              <li>
                <div className="bg-amber-100  w-100 h-60 flex items-center  rounded-2xl">
                  <div className="px-4">
                    <p className="text-sm  text-gray-500 py-2 font-semibold">
                      Member Exclusive
                    </p>
                    <span className="text-2xl font-bold ">Extra 10% Off</span>
                    <p className="text-sm  text-gray-500 font-semibold">
                      on all orders
                    </p>

                    <button className="text-white bg-orange-400 p-1 rounded my-2 text-sm  font-semibold">
                      Join now
                    </button>
                  </div>
                  <div>
                    <img src={crown} alt="" className="w-50 pl-4" />
                  </div>
                </div>
              </li>
            </ul>
          </section>

          <section className="  m-5 flex justify-center ml-20">
            <div className="   mr-10    ">
              <h1 className="text-lg font-bold">Products</h1>

              <div className="flex gap-4  w-7xl  overflow-x-scroll  p-4 ">
             
                
                {
               products.map((data , index)=>(    <div key={index}> <Productcard data={data} /></div>   ))
                }
              </div>
             
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;
