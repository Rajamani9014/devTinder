const express = require("express");

const app = express();



app.use("/test",(req,res) => {
    res.send('Testing');
});

app.use("/testing",(req,res) => {
    res.send("Hello for Testing url...");
});

app.use("/",(req,res) => {
    res.send('Hello');
});``

app.listen(3000, () => {
    console.log("server is running at port 3000...");
});