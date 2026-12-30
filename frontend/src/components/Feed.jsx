import React, { useEffect, useState } from 'react'
import axios from "axios" 
const Feed = () => {
   const[posts,setposts] = useState([

   ])

   useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
         setposts(res.data.posts)
          
        })
        .catch((err)=>{
          console.log(err)
        })
   },[])
  return (
    <div className="feed-container">
        <h1 className="feed-title">User posts</h1>
        {!posts ? "No posts found" :
          posts.map((post, index)=>(
            <div className="post-card" key={index}>
            <img  className="post-image" src={post.img}/>
            <div  className="post-content">
              <p>Caption = {post.caption}</p>
           </div>
        </div>
       
        ))}
        
    </div>
  )
}

export default Feed