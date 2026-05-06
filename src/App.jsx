
import { useState } from "react"
import Navbar from "./components/Navbar"
import Carousel from './components/Carousel'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import Home from './pages/Home'
import MyProducts from './pages/MyProducts'
import SelectedProduct from "./pages/SelectedProduct"
import CartView from "./pages/CartView"
import {CartProvider}  from './context/CartContext'
export default function App(){


  return(

    <>
<BrowserRouter>
<CartProvider>
 <Navbar></Navbar>
 <Routes>
 <Route path="/login" element={<Login/>}></Route>
  <Route path="/home" element={<Home/>}></Route>
  <Route path='/products' element= {<MyProducts/>}> </Route>
   <Route path='/cart' element= {<CartView/>}> </Route>
  <Route path='/oneproduct/:id'  element={<SelectedProduct />} ></Route>
 </Routes>

</CartProvider>
</BrowserRouter>

 

    </>
  )
}