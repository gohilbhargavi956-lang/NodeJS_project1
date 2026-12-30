const mongoose = require("mongoose")

async function connectDB() {
 mongoose.connect("mongodb+srv://gohilbhargavi956_db_user:kmuo3F1Yy2Vbkam5@cluster0.pzbcgvk.mongodb.net/backendpost")
    .then(()=>{
        console.log("MongoDB connected")
    })
    .catch((error)=>{
        console.log("error",error)
    })
}

module.exports=connectDB