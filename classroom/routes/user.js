const express = require("express");
const router = express.Router();

router.get("/users",(req,res)=>{
    res.send("Get for users");
});
router.get("/users/:id",(req,res)=>{
    res.send("Get for posts");
});

module.exports = router;