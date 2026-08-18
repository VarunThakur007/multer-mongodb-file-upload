require('dotenv').config();
const express = require("express")
const userRouter = require("./routes/user")
const connectDb = require("./connection/dbConnection")

connectDb()

const app = express()
app.set("view engine", "ejs")

app.use("/",userRouter)


app.listen(process.env.PORT , () => {
    console.log("Sever started")
})