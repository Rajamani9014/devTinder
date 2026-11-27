const jwt = require("jsonwebtoken");
const User = require("../model/user");

const userAuth = async(req,res,next) => {
    const {token} = req.cookies;
    
    if(!token){
        throw new Error("Invalid Token...");
    }
    const decodeObj = await jwt.verify(token,"DEVTINDER@790");
    const {_id} = decodeObj;
    
    const user = await User.findById(_id);
   // console.log("user:",user)
    if(!user){
        throw new Error('User not found');
    }
    req.user = user;
    next();
}

module.exports = {userAuth}