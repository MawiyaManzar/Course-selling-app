const mongoose = require("mongoose")

// defing schema
const userSchema = new mongoose.Schema({
    email: String,
    Password: String,
    purchasedCourses:[{
        type:mongoose.Schema.Types.ObjectId,// object id is randomly genrated id whenever you are creating any columns
        ref:'courseModel'
    }]
})

const CourseSchema = new mongoose.Schema({
    title:String,
    price:Number
})

const userModel = mongoose.model('usermodel',userSchema)
const courseModel = mongoose.model('courseModel',CourseSchema)


//Inserting elements inthe db
userModel.create(
    {
        email:req.body.email,
        Password:req.body.Password
    }
)

//reading
userModel.findById("objectid")
userModel.findOne({
    email:"kirat@gmail.com"
})

userModel.find({
    email:"kirat@gmail.com"
})

userModel.updateOne(
    {"id":"1"},

)

userModel.updateMany({
    premium:true
})

userModel.deleteMany({

})

userModel.deleteOne({
    username:"kriat@gmail.com"
})