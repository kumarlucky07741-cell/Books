import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const LoginPage = () => {
    let[data,setData]=useState({
        
        email:"",
        password:"",
    })
 const navigate=useNavigate();
    const handlForm=async(e)=>{
      await setData({...data,[e.target.name]:e.target.value});
    }
    const postData=async(e)=>{
     e.preventDefault()
     const response= await fetch("http://localhost:5000/api/user/login",{
        method:"POST",
       headers:{
        "Content-Type":"application/json"
       },
       credentials:"include",
       body:JSON.stringify(data)
    })
    const result= await response.json();
    console.log(result)
    alert(result.success)
    if(result.success){
    navigate("/")}
    }
  return (
    <div><fieldset>
        <legend>Login</legend>
        <form onSubmit={postData}>
            <input type="text" name='email' value={data.value}    onChange={handlForm}   placeholder='Username'/>
            <input type="text" name='password' value={data.value} onChange={handlForm}   placeholder='Username'/>
            <button type='submit'> Login</button>

        </form>
        </fieldset></div>
  )
}

export default LoginPage