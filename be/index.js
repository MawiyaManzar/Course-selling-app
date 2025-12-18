const express = require("express")
const mongoose = require("mongoose")
const {courseRouter}=require ("./routes/course")
const {userRouter}=require ("./routes/user")
const {adminRouter}=require ("./routes/admin")
const {adminModel} = require("./db")
const cors = require('cors')

const app = express()
app.use(cors())

app.use(express.json())

app.use("/api/v1/user",userRouter)
app.use("/api/v1/admin",adminRouter)
app.use("/api/v1/course",courseRouter)

async function main(){
    await mongoose.connect("mongodb+srv://mawiyamanzar:8750688779@cluster1.lqstsqr.mongodb.net/")
    console.log("listening to port 3000")
    app.listen(3000)
} 
main()