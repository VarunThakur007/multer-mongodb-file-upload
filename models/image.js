const mongoose = require("mongoose")

const image = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    image:{
        type:Buffer,
        required:true
    },
    contentType: {
        type: String,
        required: true
    }
})

const Images = mongoose.model("image",image)

module.exports = Images