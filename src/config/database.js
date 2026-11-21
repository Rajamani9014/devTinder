const mangoose = require("mongoose");

const connectDB = async () => {
    await mangoose.connect("mongodb+srv://rajamanimedicharla_db_user:GCtHOpDCZxxkRNue@cluster0.zd9zjrv.mongodb.net/devtinder")
};

module.exports = connectDB;