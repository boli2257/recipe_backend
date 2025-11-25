import express, { response } from 'express'
import cors from 'cors'
import dotenv from "dotenv"
import cloudinary from './cloudinaryConfig.js'
dotenv.config()


const app = express()
app.use(cors())
app.use(express.json({limit:"5mb"}))
//feltöltés végpont:
app.post('/api/uploadImage', async (req,res)=>{
    try {
        const {image} = req.body
        const uploadResponse = await cloudinary.uploader.upload(image, {folder:"recipes"})
        res.json({
            serverMsg:"Image uploaded!",
            url:uploadResponse.secure_url,
            public_id:uploadResponse.public_id
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({serverMsg:"Upload failed!"})
    }
})
app.post('/api/deleteImage',async (req,res)=>{
    try {
        const {public_id}=req.body

        console.log("Public_id kliens oldalról: "+public_id);
        const deleteresponse = await cloudinary.uploader.destroy(public_id)
        if(deleteresponse.result=='ok') response.json({serverMsg:"Image deleted successfully!"})
        else response.status(404).json({serverMsg:"Imgae not found or already deleted!"})
        } catch (error) {
        console.log(error);
        res.status(500).json({serverMsg:"Delete failed!"})
    }
})

const port = process.env.PORT || 5050
app.listen(port,()=>console.log(`Server listening on port:${port}`))