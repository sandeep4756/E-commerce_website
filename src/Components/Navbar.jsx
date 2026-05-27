import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div className='flex justify-center fixed top-0  left-0 right-0 bg-white z-40 '>
        <header className='mt-3 w-fit   '>
            <nav className='flex justify-center border-b-2 border-gray-300 py-3  w-7xl'>
                <ul className='flex gap-25 justify-start items-center'>
                    <li>
                        <div className='mr-10'>
                            <h1 className='font-bold text-2xl'>Velora</h1>
                        </div>
                    </li>
                       <li className='flex items-center gap-3'>
                        <div>

                        
                        <div className='flex items-center  border-2 w-fit rounded  border-gray-300 p-1'>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#666666"><path d="M148.08-261.08v-55.96h663.84v55.96H148.08Zm0-191.34v-55.96h663.84v55.96H148.08Zm0-191.35v-55.96h663.84v55.96H148.08Z"/></svg>
                            <select className='p-1  text-sm  border-gray-500 rounded-md  focus:outline-none'>
                                
                                 <option > All categories</option>   
                                
                                <option >men</option>
                                <option >women</option>
                                <option >Elctronic</option>
                                <option >home & living</option>
                                <option >Beauty</option>
                                <option >Sports</option>

                             
                            </select>
                        </div>
                        </div>
                  
                        <div className=' w-fit flex items-center '>
                            <input type="search" name="" id=""  placeholder='Search products and more...' className=' text-sm w-100  p-2 border-2 [&::-webkit-search-cancel-button]:appearance-none   px-2 rounded border-gray-300  focus:outline-blue-400 ' />
                            <button type='submit' className='p-2 bg-red-600 rounded relative right-1'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="m777.65-143.89-247.89-248q-29.61 24.77-68.3 38.22-38.69 13.44-79.23 13.44-100.36 0-169.74-69.43-69.37-69.42-69.37-169.5 0-100.07 69.32-169.53 69.31-69.46 169.49-69.46t169.65 69.47q69.46 69.47 69.46 169.62 0 41.91-14.08 80.75-14.08 38.85-37.58 67.28l248 247.41-39.73 39.73Zm-395.57-252.3q76.8 0 129.9-53.02 53.1-53.03 53.1-130 0-76.98-53.1-129.98-53.1-53-130-53t-129.9 53.02q-53 53.02-53 130 0 76.98 53.01 129.98 53.02 53 129.99 53Z"/></svg></button>

                        </div>
                    </li>
                    
                    <li className='flex gap-11 '>
                         <div className='flex cursor-pointer'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="#666666"><path d="M383.71-531.17q-39.67-39.68-39.67-96.29 0-56.62 39.67-96.29 39.68-39.67 96.29-39.67 56.61 0 96.29 39.67 39.67 39.67 39.67 96.29 0 56.61-39.67 96.29Q536.61-491.5 480-491.5q-56.61 0-96.29-39.67ZM187.27-198.19v-84.08q0-28.62 15.3-52.6 15.31-23.99 41.68-37.06 58.61-28.28 117.55-42.67Q420.73-429 480.01-429q59.27 0 118.25 14.39 58.97 14.38 117.54 42.66 26.35 13.08 41.64 37.07 15.29 23.99 15.29 52.61v84.08H187.27Zm55.96-55.96h473.54v-28.07q0-12.39-7.04-22.8-7.04-10.4-19.42-17.13-51.44-25.16-104.08-38.02-52.65-12.87-106.25-12.87-53.96 0-106.43 12.87-52.47 12.86-103.66 38.02-12.58 6.73-19.62 17.17-7.04 10.44-7.04 22.71v28.12ZM536.5-570.96q23.5-23.5 23.5-56.5t-23.5-56.5q-23.5-23.5-56.5-23.5t-56.5 23.5q-23.5 23.5-23.5 56.5t23.5 56.5q23.5 23.5 56.5 23.5t56.5-23.5Zm-56.5-56.5Zm0 373.31Z"/></svg>
                                <p className='text-xs'>Account <br /> <span className='font-semibold'>Sign in</span> </p>
                            </div>
                          <div className='flex items-center cursor-pointer'>
                          <svg xmlns="http://www.w3.org/2000/svg" height="25px" viewBox="0 -960 960 960" width="25px" fill="#666666"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg>  
                          <p className='text-xs'>Wishlist</p>
                        </div>
                        <Link to="/cart">
                        <div className='flex items-center cursor-pointer'>
                            <svg xmlns="http://www.w3.org/2000/svg" height="25px" viewBox="0 -960 960 960" width="25px" fill="#666666"><path d="M241.42-125.35q-19.61-19.59-19.61-47.96 0-28.38 19.58-48 19.58-19.61 47.96-19.61 28.38 0 48 19.58 19.61 19.58 19.61 47.96 0 28.38-19.58 47.99-19.58 19.62-47.96 19.62-28.38 0-48-19.58Zm380.43 0q-19.62-19.59-19.62-47.96 0-28.38 19.58-48 19.59-19.61 47.96-19.61 28.38 0 48 19.58 19.61 19.58 19.61 47.96 0 28.38-19.58 47.99-19.58 19.62-47.96 19.62-28.38 0-47.99-19.58ZM242.23-729.19l101.39 212.31h268.65q3.46 0 6.15-1.74 2.7-1.73 4.62-4.8l107.31-195q2.3-4.23.38-7.5-1.92-3.27-6.54-3.27H242.23Zm-27.05-55.96h544.47q24.35 0 36.52 20.41 12.17 20.42.98 41.51l-124.92 226.5q-9.04 16.81-25.1 26.31-16.06 9.5-34.52 9.5H325.62l-47.12 86.23q-3.08 4.61-.19 10 2.88 5.38 8.65 5.38h450.42v55.96H289.53q-39.07 0-58.67-33.07-19.59-33.07-1.4-66.27l57.08-101.63-143.83-303.26H68.08v-55.96h109.8l37.3 78.39Zm128.44 268.27h275.96-275.96Z"/></svg>
                            <p className='text-xs'>
                                cart
                               
                            </p>
                        </div>
                        </Link>
                    </li>

                </ul>
            </nav>
            <nav className='flex justify-start mt-2 bg-white py-1 '>
                <ul className='text-sm font-semibold flex gap-5 items-center '>
                    <li>
                        <button className='flex items-center text-white bg-indigo-600 p-1 rounded gap-1 px-2'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M148.08-261.08v-55.96h663.84v55.96H148.08Zm0-191.34v-55.96h663.84v55.96H148.08Zm0-191.35v-55.96h663.84v55.96H148.08Z"/></svg> Browse Collection</button>
                    </li>
                    <li>
                        <div><Link to="/">Home</Link>  </div>
                    </li>
                                        <li>
                        <div><Link to="/about">About</Link> </div>
                    </li>
                    <li>
                        <div> <Link to="/contact">Contact us</Link> </div>
                    </li>

                </ul>
            </nav>
        </header>
    </div>
  )
}

export default Navbar