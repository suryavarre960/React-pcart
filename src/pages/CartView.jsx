import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CartView(){

   let[cartData, setCartData] = useState([])

    useEffect(()=>{
     fetch('https://dummyjson.com/carts/1')
.then(res => res.json())
.then(data => console.log(data.products));
    },[])

    return (

      <>
        <h2> Cart View </h2>
        <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><Link to="/products">All Products</Link></li>
    <li class="breadcrumb-item active" aria-current="page">Selected Product</li>
  </ol>
</nav>


<div className="row">
    <div className="col-3">
 {/* {cartData[0].thumbnail} */}
    </div>

    <div className="col-9">

    </div>
</div>
      </>
    )
}