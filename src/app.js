const express = require("express");

const connectDB = require('./config/database');

const app = express();

app.use(express.json());

const User = require('./model/user');

//add the user in database
app.post('/signup',async (req,res) => {
    const user = new User(req.body);
    try{
        await user.save();
       res.send("User Added Successfully...")
    }catch(err){
        res.status(400).send("Failed to add Data")
    } 
});

//get the user
app.get('/user',async(req,res) => {
    const userEmailId = req.body.emailId;
    try{
        const user = await User.find({"emailId":userEmailId});
        if(user.length === 0){
            res.send("User Not Found");
        }else{
            res.send(user);
        }

    }catch(err){
        res.status(400).send("Failed to add Data")
    } 
});

//get all the users
app.get('/feed',async (req,res) => {
    try{
        const users = await User.find({});
        res.send(users);

    }catch(err){
        res.status(400).send("Failed to add Data")
    } 
});

//delete the user
app.delete('/user',async (req,res) => {
    const userId = req.body.userId;
    try{
        const user = await User.findByIdAndDelete({_id:userId});
        res.send("User succefully deleted...")


    }catch(err){
        res.status(400).send("Failed to add Data")
    } 
});

//update the user
app.patch('/user/:userId',async (req,res) => {
    const userId = req.params?.userId;
    const data = req.body;
    try{
        const Allowed_Updates = ["photoUrl","about","gender","age"];
        const isAllowedUpdates = Object.keys(data).every((k) => Allowed_Updates.includes(k));
        if(!isAllowedUpdates){
            throw new Error("Update not allowed")
        }
        const user = await User.findByIdAndUpdate({_id:userId},data,{runValidators:true});
        res.send("user Updated succesfully");
    }catch(err){
        res.status(400).send("Update Fails : " + err.message)
    } 
});

connectDB()
.then(() => {
    console.log("Database is connected Successfully...");
    app.listen(3000, () => {
       console.log("Server is running at port 3000...");
    });
})
.catch(err => {
    console.log("Database connot connected!!!!")
})

