import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext"
export default function Navbar(){


  const {cartCount} = useContext(CartContext)

  let navigator = useNavigate()
    function isLogout(){
      console.log("isLogout calling")
        navigator('/login')
      localStorage.removeItem('token');
    
      setValidUser(null)
    }
   
    let[isValidUser, setValidUser] = useState(null)
useEffect(()=>{
   setValidUser(localStorage.getItem('token'))
})

  

    return(
         <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        {/* Left side logo */}
        <a className="navbar-brand" href="#">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/92/36/image/31f7e3af490c225f.png?q=60" alt="mylogo"></img>
        </a>

        {/* Middle links */}
        <div className="collapse navbar-collapse justify-content-center">
          <ul className="navbar-nav mb-2 mb-lg-0">
            <li className="nav-item">
              {/* <a className="nav-link" href="#">Home</a> */}
              <Link className="nav-link" to='/home'>Home</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Services</a>
            </li>
          </ul>
        </div>

        {/* Right side login button */}
        <div className="d-flex">

         <Link className="cart d-flex" to="/cart" >
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-cart" viewBox="0 0 16 16">
  <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
</svg>

          </Link>
          {cartCount == 0 ? <div className="cartcountempty"></div> : <div className="cartcount">{cartCount}</div>}
          
          {/* <button className="btn btn-primary" to>Login</button> */}
        {isValidUser ? <Link className="btn btn-primary" onClick={isLogout} >Logout</Link> :
         <Link className="btn btn-primary" to='/login' >Login</Link>}
        </div>
      </div>
    </nav>
    )
}