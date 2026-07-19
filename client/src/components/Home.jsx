import React from 'react'
import { useState ,useEffect} from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
    let [data,setData]=useState([]);
    const fetchData=async()=>{
        const response=await fetch("http://localhost:5000/api/v1/get-all",{
            method:"GET",
         credentials:"include",
            
        });
        const result =await response.json();
        setData(result.data);
    }
    const deleteBook=async(id)=>{
        const response=await fetch(`http://localhost:5000/api/v1/delete-book/${id}`,{
            method:"DELETE",
            credentials:"include",

        });
        const result =await response.json();
        console.log(result);
        alert("Book deleted successfully");
        fetchData(); // Refresh the book list
    };
    useEffect(()=>{
    fetchData();
    },[])
  return (
    <>
    <h1 className="text-2xl font-bold mb-4 text-center bg-light">ALL books</h1>
   <div className="row bg-light  p-4">
     {
        data.map((item)=>{
            return(
               
                    <div className="col-lg-6 mb-4 h-400 " key={item._id}>
                        <div className="card p-1 shadow-sm">
                            <div className="card-body bg-light " >
                                <h1 className="card-title bg-primary text-white p-2"> {item.title}</h1>
                                <hr></hr>
                                <h2 className="card-text bg-light text-dark">{item.author}</h2>
                                <p className="card-text bg-light text-dark fw-bold">{item.year}</p>
                                <Link to={`/edit-book/${item._id}`} className="btn btn-primary">Edit</Link>
                                <button className="btn btn-danger ms-2" onClick={() => deleteBook(item._id)}>Delete</button>
                            </div>

                        </div>
                    </div>
               
               
            )
        })
     }
 </div>
  
    </>

  )
}

export default Home