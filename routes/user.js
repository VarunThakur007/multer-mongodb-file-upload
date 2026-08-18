const express = require("express")
const multer = require("multer")
const uploadImage = multer( {storage:multer.memoryStorage()})
const Images = require("../models/image")
const router = express.Router()

router.get("/uploadImage", (req, res) => {
    res.render("uploadImage",)
})

router.get("/view", async (req,res) => {
    const images = await Images.find({})
    res.render("imagenames", { images })
})

router.post("/users", uploadImage.single("image") , async (req,res) => {
    const name = `${Date.now()} ${req.file.originalname}`
    const image = Images({name : name, image : req.file.buffer, contentType: req.file.mimetype})
    await image.save()
    return res.end("saved successfully in database")
})

module.exports = router