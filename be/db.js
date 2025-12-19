const mongoose = require("mongoose")
const ObjectId= mongoose.Types.ObjectId
const Schema = mongoose.Schema

mongoose.connect("")


const userSchema = Schema({
    email: {type:String, unique:true},
    password: String,
    firstName: String,
    lastName: String
});

const courseSchema = Schema({
    title:String,
    description:String,
    price:Number,
    imageUrl:String,
    creatorId:ObjectId
})

const adminSchema = Schema({
    email: {type:String, unique:true},
    password: String,
    firstName: String,
    lastName: String
})

const purchaseSchema = Schema({
    
})


const userModel = mongoose.model("user",userSchema)
const courseModel = mongoose.model("course",courseSchema)
const adminModel = mongoose.model("admin",adminSchema)
const purchaseModel = mongoose.model("purchase",purchaseSchema)

module.exports={
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}