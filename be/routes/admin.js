const {Router} = require("express")
const {adminModel,courseModel} = require("../db")
const adminRouter = Router()
const jwt = require("jsonwebtoken");
const  { JWT_ADMIN_PASSWORD } = require("../config");
const { adminMiddleware } = require("../middleware/admin");


adminRouter.post("/signup",async function(req,res){
        const {email, password ,firstname, lastname} = req.body  
        
        await adminModel.create({
            email:email,
            password:password,
            firstname:firstname,
            lastname:lastname
        })

        
        res.json({
            message: "Signup succeeded, Admin created"
        })
    })


    //SIgnin
adminRouter.post("/signin",async function(req,res){
        const {email,password} = req.body

        const user = await adminModel.findOne({
            email:email,
            password:password
        })
        
        if(admin){
            const token = jwt.sign({
                id:user._id,
            },JWT_ADMIN_PASSWORD)
        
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


adminRouter.post("/course", async function(req, res) {
    const adminId = req.userId;

    const { title, description, imageUrl, price } = req.body;

    // creating a web3 saas in 6 hours
    const course = await courseModel.create({
        title: title, 
        description: description, 
        imageUrl: imageUrl, 
        price: price, 
        creatorId: adminId
    })

    res.json({
        message: "Course created",
        courseId: course._id
    })
})

adminRouter.get("/course/bulk",async function(req, res) {
    const adminId = req.userId;

    const courses = await courseModel.find({
        creatorId: adminId 
    });

    res.json({
        message: "Course updated",
        
    })
})

adminRouter.put("/course", async function(req, res) {
    const adminId = req.userId;

    const { title, description, imageUrl, price, courseId } = req.body;

    // creating a web3 saas in 6 hours
    const course = await courseModel.updateOne({
        _id: courseId, 
        creatorId: adminId 
    }, {
        title: title, 
        description: description, 
        imageUrl: imageUrl, 
        price: price
    })

    res.json({
        message: "Course updated",
        courseId: course._id
    })
})


module.exports={
    adminRouter:adminRouter
}
