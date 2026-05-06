import { useEffect, useState } from "react"
import { Router, useNavigate } from "react-router-dom";


export default function Login(){

   let[email, setEmail]= useState('');
   let[password, setPassword] = useState('')
   let [sucess, setSucess] = useState(null)
  let [error, setError] = useState(null)
   let navigate = useNavigate()
  function handleEmail(e){
 console.log(e.target.value)
  setEmail(e.target.value

  )
  }

  function handlePassword(e){
    console.log(e.target.value)
    setPassword(e.target.value)
  }


  function handleLogin(){
 const credentials = {username: email, password: password}
   
    fetch('https://dummyjson.com/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(credentials)
})
  .then(response => response.json())
  .then(data => {
    console.log(data.accessToken)
    if(data.accessToken){
      setSucess("User Logined sucessfully.....")
      localStorage.setItem('token', data.accessToken)
      localStorage.setItem('userName', data.lastName)
      navigate('/products')
    } else{
      setError(data.message)
    }
  }) 
   
  }


    return(
<div className="row">

    <div className="col-4">

    </div>
    <div className="col-6">
        <h2 className="mb-4">Login</h2>
         {error  && <p className="alert alert-danger">{error}</p>}
         {sucess && <p className="alert alert-primary">{sucess}</p>}
        <form>
  <div className="form-group">
    <label for="exampleInputEmail1">Email address</label>
    <input type="email" className="form-control" onChange={handleEmail} placeholder="Enter email"></input>

  </div>
  <div className="form-group mt-4">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" className="form-control" onChange={handlePassword} placeholder="Password"></input>
  </div>
  <button type="button" className="btn btn-primary mt-4" onClick={handleLogin}>Submit</button>
</form>
</div>
</div>

    )
}