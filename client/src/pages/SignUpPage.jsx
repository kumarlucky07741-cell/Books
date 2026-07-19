import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const SignUpPage = () => {
    let[data,setData]=useState({
        username:"",
        email:"",
        password:"",
    })
 const navigate=useNavigate();
    const handlForm=(e)=>{
       setData({...data,[e.target.name]:e.target.value});
    }
    const postData=async(e)=>{
     e.preventDefault()
     console.log("function called")
     const response= await fetch("http://localhost:5000/api/user/signUp",{
        method:"POST",
       headers:{
        "Content-Type":"application/json"
       },
       credentials:"include",
       body:JSON.stringify(data)
    })
    const result= await response.json();
    console.log(result)
    alert(result);
    if(result.success==true){
    navigate("/login")}
    }
  return (
    <div><fieldset>
        <legend>SignUp</legend>
        <form onSubmit={postData}>
            <input type="text" name='username' value={data.username} onChange={handlForm}   placeholder='Username'/>
            <input type="text" name='email' value={data.email}    onChange={handlForm}   placeholder='email'/>
            <input type="text" name='password' value={data.password} onChange={handlForm}   placeholder='password'/>
            <button type='submit'> Register</button>

        </form>
        </fieldset></div>
  )
}

export default SignUpPage