const mongoose = require('mongoose');
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
    {
        firstName : {
            type:String,
            required:true,
            minLength: 4,
            maxLength:20
        },
        lastName : {
            type:String,
            required:true
        },
        emailId : {
            type:String,
            required: true,
            unique:true,
            lowercase:true,
            trim:true,
            validate(value){
                if(!validator.isEmail(value)){
                    throw new Error("Invalid Email: "+value);
                }
            }
        },
        password : {
            type:String,
            required: true,
             validate(value){
                if(!validator.isStrongPassword(value)){
                    throw new Error("Enter a Strong Password: "+value);
                }
            }
        },
        age : {
            type:Number,
            min:18
        },
        gender : {
            type:String,
            validate(value){
                if(!["male","female","others"].includes(value)){
                    throw new Error("Gender data is not valid");
                }
            }
        },
        photoUrl:{
            type:String,
            default: "https://media.istockphoto.com/id/2171382633/vector/user-profile-icon-anonymous-person-symbol-blank-avatar-graphic-vector-illustration.jpg?s=612x612&w=0&k=20&c=ZwOF6NfOR0zhYC44xOX06ryIPAUhDvAajrPsaZ6v1-w=",
            validate(value){
                if(!validator.isURL(value)){
                    throw new Error("Invalid Photo URL: "+value);
                }
            }
        },
        about:{
            type: String,
            default: "This is defauly about to the user"
        },
        skills:{
            type:[String],
        }
    },{
     timestamps:true,
    }
   
)

userSchema.methods.getJWT = async function(){
    const user = this;

    const token = await jwt.sign({_id:user._id},"DEVTINDER@790",{expiresIn:"7d"});

    return token;
}

userSchema.methods.validatePassword = async function(passwordInput){
    const user = this;
    const passwordHash = user.password;
    const isValidatePassword = await bcrypt.compare(passwordInput,passwordHash);

    return isValidatePassword;
}

module.exports = mongoose.model("User",userSchema);