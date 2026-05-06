import { useContext, useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Checkout from "./Checkout"

import { CartContext } from "../context/CartContext"

export default function selectedProduct(){

  const {setCartCount} = useContext(CartContext)


   const {id} = useParams()
  const [selectedProduct, setSelectedProduct] = useState({})
 
  let [checkoutData, setCheckoutData] = useState(null)
  let[pQuantity, setQuantity] = useState(0)
   useEffect(()=>{
    console.log("selected id is ", id)
     fetch(`https://dummyjson.com/products/${id}`).then((data)=> data.json())
     .then((res)=> 
       setSelectedProduct(res))
    

   },[])


   function increment(){
    setQuantity(++pQuantity)
   }

   function decrement(){
    setQuantity(--pQuantity)
   }
   function addToCartHandler(){
    fetch('https://dummyjson.com/carts/add', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    userId: 1,
    products: [
      {
        id: id,
        quantity: pQuantity,
      },

    ]
  })
})
.then(res => res.json())
.then((data)=> {
  setCheckoutData(data),
 setCartCount(1)
}
);
   }
    return (
        <div className="row">



            <div className="col-5">
             <img src={selectedProduct?.images} alt="image" style={{width:'500px'}}></img>
            </div>
            <div className="col-7">
                <nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><Link to="/products">All Products</Link></li>
    <li class="breadcrumb-item active" aria-current="page">Selected Product</li>
  </ol>
</nav>

            <h2>{selectedProduct.title} 

                <span className="discount">Discount :{selectedProduct.discountPercentage}</span>
            </h2>
            <p>{selectedProduct.description}</p>
              
            <h2>{selectedProduct.price} $ </h2>
              <button className="btn btn-success" onClick={increment}>+</button>{pQuantity}<button className="btn btn-warning mr-2" onClick={decrement} style={{marginRight: '10px'}}>-</button>
            <button className="btn btn-primary ml-4" onClick={addToCartHandler} disabled={pQuantity == 0 ? true : false}>Add to cart</button>
           
             

              <div>

               { checkoutData && <Checkout checkoutPData={checkoutData}></Checkout>}
              </div>

            </div>

            <div className="accordion accordion-flush" id="accordionFlushExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        Accordion Item #1
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item’s accordion body.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Accordion Item #2
      </button>
    </h2>
    <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the second item’s accordion body. Let’s imagine this being filled with some actual content.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
        Accordion Item #3
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the third item’s accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
</div>


        </div>
    )
}