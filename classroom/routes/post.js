const express = require("express");
const router = express.router();

app.post("/posts",(req,res)=>{
    res.send("Post for posts");
})

app.delete("/posts/:id",(req,res)=>{
    res.send("Delete for posts");
})