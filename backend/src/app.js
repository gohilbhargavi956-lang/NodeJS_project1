const express = require("express")
const app = express()
const postModel = require("./models/post.model")
const fileupload = require("./services/image.service")
const multer = require("multer")
const cors = require("cors")
const upload = multer ({storage : multer.memoryStorage()})


app.use(express.json())
app.use(cors())

// post

 app.post("/create-post",upload.single("img"),async(req,res)=>{
    const buffer = req.file.buffer;
    const caption = req.body.caption;
    const originalname= req.file.originalname;
    const result = await fileupload(buffer,originalname)

    console.log(result)
    const post = await postModel.create({
        img:result.url,
        caption : caption
    })

     res.status(201).json({
        message:"Post Created."
     })
   
 })


// GET

     app.get("/posts",async(req,res)=>{
     const posts = await postModel.find()
        
        res.status(200).json({
        message: "Posts fetched successfully",
        posts: posts
          })
        })
module.exports =app;