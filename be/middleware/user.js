const jwt = require("jsonwebtoken")
const {JWT_USER_PASSWORD}= require("../config")

function userMiddleware(req,res,next){
    const token = req.headers.token
    const decoded = jwt.verify(token,JWT_USER_PASSWORD)

    if(decoded){
        req.userId = decoded.id
        next()
    }
    else{
        res.status(403).json({
            message: "you are not signed in"
        })
    }
}
function userMiddleware(res,req,next){
    const username=req.headers.username
    const password=req.headers.password

    Admin.findOne({
        username:username,
        password:password
    })
    .then(function(value){
        if (value){
            next()
        } else  {
            res.status(403).json({
                message:"ERROR , user doesn't exist"
            })
        }
    })
}
 


module.exports ={
    userMiddleware: userMiddleware
}