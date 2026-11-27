const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema({
    fromUserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    toUserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    status:{
        type:String,
        required:true,
        enum:{
            values:["ignored","interested","accepted","rejected"],
            message:`{VALUE} is incorrect status`
        }
    }  
},{timestamps:true});

connectionRequestSchema.pre('save',async function () {
    const connectionRequest = this;

    if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
        throw new Error("cannot send connection Request to yourself!")
    }
   
});

// const conectionRequestModel = new mongoose.model("ConnectionRequest",connectionRequestSchema);

// module.exports = conectionRequestModel;

module.exports = mongoose.model("ConnectionRequest",connectionRequestSchema);