const mongoose = require("mongoose")

async function connectDb(uri = process.env.MONGO_URI) {
    await mongoose.connect(uri)
}

module.exports = connectDb