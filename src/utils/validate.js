const validator = require("validator");

const validateSignupData = (req) => {
    const {firstName,lastName,emailId,password} = req.body;

    if(!firstName || !lastName){
        throw new Error("Name is required");
    }else if (!validator.isEmail(emailId)){
        throw new Error("Invalid EmailId");
    }else if (!validator.isStrongPassword(password)){
        throw new Error("Please Enter strong password");
    }
}

const validateEditProfile = (req) => {
    const editValidateFields = ["firstName","lastName","age","gender","photoUrl","about","skills"];

    const isEditValidate = Object.keys(req.body).every((field) => editValidateFields.includes(field));

    return isEditValidate;
}

module.exports = {validateSignupData,validateEditProfile};