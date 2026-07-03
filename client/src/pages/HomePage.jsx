import React, { useEffect, useState } from 'react'
import Navbaar from './../components/Navbaar'
import { Link } from 'react-router-dom';
const HomePage = () => {
let [data,setData]=useState([]);

    const fetchData=async()=>{
        try {
            const response =await (await fetch("http://localhost:5000/api/v1/")).json();
            setData(response);
        } catch (error) {
            console.log(error);
        }
    }
   

  return (
    <>
    <Link to="/" onClick={()=>{fetchData()}}>Create Book</Link>
     {
        data.map((item)=>{
            return(
                <>
                <h1>{item.title}</h1>
                <h1>{item.author}</h1>
                <h1>{item.year}</h1>
                </>

            )
        })
     }
     </>
  )
}

export default HomePage