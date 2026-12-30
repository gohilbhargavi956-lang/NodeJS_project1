const Imagekit = require("@imagekit/nodejs")
 const client = new Imagekit({
    privateKey: "private_LDvMQbPdsyO0KeN54/BXZSky008=",
})


 async function  fileupload(buffer,originalname){
     const result = await client.files.upload({
        file :buffer.toString("base64"),
        fileName : originalname
     })
     return result;
 }

 module.exports = fileupload;