import { use, useEffect, useState } from "react"
import { data, Link } from "react-router-dom"


export default function MyProducts(){

  let[allProducts, setAllProducts] =  useState([])

  let [searchVal, setSearchVal] = useState('')

    useEffect(()=>{
        fetch('https://dummyjson.com/products').then((res)=>
          res.json()
        ).then((data)=>{
      console.log(data)
    setAllProducts(data.products)
        })
    },[searchVal])


    function buyHandler(){
      console.log("product buy cliked..")
    }


    function handleSearch(e){
   console.log(e.target.value)
   setSearchVal(e.target.value)
    }
    function searchProduct(){
      fetch(`https://dummyjson.com/products/search?q=${searchVal}`)
.then(res => res.json())
.then(data => setAllProducts(data?.products));
    }
      return(
        <>
        <h2>All Products</h2>

       <div style={{display:'flex'}}>
         <input type="text" placeholder="Search Product.." className="form-control" onChange={handleSearch}></input>
        <button type="button" className="btn btn-warning" onClick={searchProduct}>Search</button>

     
        </div>
         <div className="row py-4" style={{marginTop: '5px'}}>
    {
     allProducts.map((item)=>(
        <div className="col-3">
       <div className="card" style={{width:'18rem'}}>
  <img src={item.thumbnail} className="card-img-top" alt="..."></img>
  <div className="card-body">
    <h5 className="card-title">{item.title}</h5>
   <p>Price: {item.price}</p>
   {item.stock > 3 ? <Link to={`/oneproduct/${item.id}`}>Buy</Link> : <p style={{color: 'red'}}>Low Stock</p>}
    
  </div>
  
</div>
  </div>
     ))
    }


  

      </div>
        </>

      )
}