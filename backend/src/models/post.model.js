const mongoose = require("mongoose")
 const postSchema = mongoose.Schema({
    img :{
        type : String,
        require :true
    },
    caption : {
        type : String
    }

 })

 const postModel = mongoose.model("post",postSchema)

 module.exports=postModel