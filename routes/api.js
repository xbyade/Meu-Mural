const express = require("express");
const router = express.Router();
const post = require("../../model/post");

router.post("/new", express.json(), (req, res) =>{

    console.log(req.body);
    
    let title = req.body.title;
    let descript = req.body.descript;
    
    post.newPost(title, descript);

    res.send("Post Adicionado.")
    
});

router.get("/teste", (req, res) =>{
    res.send("API teste rodando...");
});

router.get("/all", (req, res) =>{
    let rotaModel = post.getAll();

    res.send(rotaModel);
    
});




module.exports = router;