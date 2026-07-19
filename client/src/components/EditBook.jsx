import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

const EditBook = () => {
    const { id } = useParams();
    const navigate=useNavigate();
    let [data, setData] = useState({
        title:"",
        author:"",
        year:"",
    })
    const getData= (e) => {
        setData({...data,[e.target.name]:e.target.value});
    }
    const postData = async (e) => {
        e.preventDefault();
        const response = await fetch(`http://localhost:5000/api/v1/edit-book/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials:"include",

            body: JSON.stringify(data)
        });
        const result = await response.json();
        console.log(result);
        alert("Book updated successfully");
        navigate("/");
    }
    return (
    <>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <h2>Edit Book</h2>
          <form onSubmit={postData}>
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input type="text" onChange={getData} name='title' value={data.title} className="form-control" id="title" placeholder="Enter book title"/>
            </div>
            <div className="form-group">
              <label htmlFor="author">Author</label>
              <input type="text" onChange={getData} name='author' value={data.author} className="form-control" id="author" placeholder="Enter author name"/>
            </div>
            <div className="form-group">
              <label htmlFor="year">Year</label>
              <input type="number" onChange={getData} name='year' value={data.year} className="form-control" id="year" placeholder="Enter book year"/>
            </div>
            <button type="submit" className="btn btn-primary">Edit Book</button>
          </form>
        </div>
      </div>
    </div>
    </>
  )
}

export default EditBook