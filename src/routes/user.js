const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../model/connectionRequest");
const userRouter = express.Router();
const User = require('../model/user');

userRouter.get('/user/requests/received',userAuth,async(req,res) => {
    try{
        const loggedInUser = req.user;

        const connectionRequests = await ConnectionRequest.find({
            toUserId:loggedInUser._id,
            status:"interested"
        }).populate("fromUserId",["firstName","lastName"]);
        res.json({message:"connection Requests",data:connectionRequests});

    }catch(err){
        res.status(400).send("Error : " + err.message);
    }
});

userRouter.get('/user/connections',userAuth,async(req,res) => {
    try{
        const loggedInUser = req.user;

        const connectionRequests = await ConnectionRequest.find({
            $or:[
                {fromUserId:loggedInUser._id,status:"accepted"},
                {toUserId:loggedInUser._id,status:"accepted"}
            ]
        }).populate("fromUserId","firstName lastName").populate("toUserId","firstName lastName");

        
        const data = connectionRequests.map(row => {
           if(row.fromUserId._id.toString() === loggedInUser._id.toString()){
            return row.toUserId
           }
           return row.fromUserId
        });

        res.json({data});

    }catch(err){
        res.status(400).send("Error: "+err.message);
    }
});

userRouter.get('/user/feed',userAuth,async(req,res) => {
    try{
        const loggedInUser = req.user;

        const page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        limit = limit>50 ? 50 : limit;

        const skip = (page -1) * limit;

       const connectionRequests = await ConnectionRequest.find({
        $or:[
            {fromUserId:loggedInUser._id},
            {toUserId:loggedInUser._id}
        ]
       }).select("fromUserId toUserId");

       const hideUserFromFeed = new Set();

       connectionRequests.forEach((req) => {
        hideUserFromFeed.add(req.fromUserId.toString());
        hideUserFromFeed.add(req.toUserId.toString());
       });

       console.log(hideUserFromFeed);

       const users = await User.find({
        $and:[
        { _id:{$nin:Array.from(hideUserFromFeed)}},
        { _id:{$ne:loggedInUser._id}},
        ]
    }).select("firstName lastName photoUrl about age gender skills").skip(skip).limit(limit);
      

       res.send(users);
        

    }catch(err){
        res.status(400).send("Error : "+err.message);
    }
})

module.exports = userRouter;