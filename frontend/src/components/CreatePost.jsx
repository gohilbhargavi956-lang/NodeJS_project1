import axios from 'axios';
import React, { useState } from 'react'
const CreatePost = () => {
  const [res ,setRes]= useState(null)
  const handleSubmit= async(event)=>{
      console.log("From submitted")
      event.preventDefault();
      const formData = new FormData(event.target)
      axios.post("http://localhost:3000/create-post",formData)
      .then((res)=>{
        console.log(res.data)
        setRes(res.data.message)
      })
      .catch((error)=>{
        console.log("error",error)
        setRes(error)
      })
  }
  
  return (
    <div className="create-post-container">
      <h1 className="page-title"> Create post page</h1>
      <form onSubmit={handleSubmit} className="create-post-form">
        <label htmlFor="img">Image : </label>
       <input type="file" accept="/image" name="img" id="img" className="image-input"/>
          <br />
          <br />
        <label htmlFor="caption">Caption : </label>
        <input type="text"  name="caption" id="caption" className="caption-input"/>
        <button type='submit' className="submit-btn">Submit</button>
      </form>
      
      <div className="response-message">

        {!res ? " ": <h1>Post created successfully</h1>}
      </div>

    </div>
  )
}

export default CreatePost