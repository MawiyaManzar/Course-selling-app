const { Router }=require("express")
const { userModel } = require("../db")
const userRouter=Router()
const jwt = require("jsonwebtoken");
const  { JWT_USER_PASSWORD } = require("../config");
const { userMiddleware } = require("../middleware/user");

    /*email: {type:String, unique:true},
    password: String,
    firstName: String,
    lastName: String*/
     
    userRouter.post("/signup",async function(req,res){
        const {email, password,firstname,lastname} = req.body  
        
        const user = await userModel.create({
            email:email,
            password:password,
            firstname:firstname,
            lastname:lastname
        })

        const token = jwt.sign({
            id:user._id,

        },JWT_USER_PASSWORD)

        
        res.json({
            message: "signup succeeded",
            token: token
        })
    })


    //SIgnin
    userRouter.post("/signin",async function(req,res){
        const {email,password} = req.body

        const user = await userModel.findOne({
            email:email,
            password:password
        })
        
        if(user){
            const token = jwt.sign({
                id:user._id,
            },JWT_USER_PASSWORD)
        
        res.json({
            token: token
        })
    } 
    else {
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }


    })
    userRouter.get("/purchases",function(req,res){
        res.json({
            message: "signup endpoint"
        })
    })

    userRouter.post('/courses/:courseId',userMiddleware,(req,res)=>{
        //implement course  purchase logic
        const courseId = req.params.courseId;
        const username = req.params.username;
        userModel.updateOne({
            username:username
        },{
            purchasedCourses:{
                '$push': courseId
            }
        })
    })

module.exports={
    userRouter:userRouter
}