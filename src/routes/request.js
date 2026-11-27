const express = require("express");
const requestRouter = express.Router();
const {userAuth} = require('../middlewares/auth');
const User = require('../model/user');
const ConnectionRequest = require('../model/connectionRequest');


requestRouter.post('/request/send/:status/:toUserId',userAuth,async(req,res) => {
    try{
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;

        const allowedStatus = ["ignored","interested"];
        if(!allowedStatus.includes(status)){
            throw new Error("status is not correct")
        }

        const toUser = await User.findById(toUserId);

        if(!toUser){
            throw new Error("User is not Found.")
        }

        const existingConnectionRequest = await ConnectionRequest.findOne({
            $or : [
                {fromUserId,toUserId},
                {fromUserId:toUserId,toUserId:fromUserId}
            ]
        });

        if(existingConnectionRequest){
            return res.status(400).send({message:"Connection Request already exists"})
        }
        const connectionRequest = new ConnectionRequest({
            fromUserId,toUserId,status
        });

        const data = await connectionRequest.save();

        res.json({message:"connection request sent successfully",data})

    }catch(err){
        res.status(400).send("Error: "+err.message);
    }
});


requestRouter.post('/request/review/:status/:requestId',userAuth,async(req,res) => {
    try{
        const loggedInUser = req.user;
        const {status,requestId} = req.params;

        const allowedStatus = ["accepted","rejected"];
        if(!allowedStatus.includes(status)){
            return res.status(404).send("status not Found!");
        }
         
        const connectionRequest = await ConnectionRequest.findOne({
            _id:requestId,
            toUserId: loggedInUser._id,
            status:"interested"
        });
        

        if(!connectionRequest){
            return res.status(404).json({
                message:"Connection Request Not found"
            })
        }

        connectionRequest.status = status;
        const data = await connectionRequest.save();

        res.json({
            message:"Connection Request " + status,data
        })


    }catch(err){
        res.status(400).send("Error: "+err.message);
    }
});

module.exports = requestRouter;