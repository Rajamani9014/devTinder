const adminAuth = (req,res,next) => {
    console.log("Admin calls")
    const token = "xyz";
    const isAuthorized = token === "xyz";
    if(!isAuthorized){
        res.send("Unauthorized user");
    }else{
        next();
    }
}

module.exports = {adminAuth}