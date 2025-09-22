const express = require("express");
const router = express.Router();
const {User} = require("../models");
const bcrypt = require("bcrypt");
const {sign} = require("jsonwebtoken");
const { validateToken } = require("../middlewares/AuthMiddlewares");

router.post("/", async (req, res) => {
    const {username, password} = req.body;
    bcrypt.hash(password, 10).then((hash) => {
        User.create({
            username: username,
            password: hash,
        })

        res.json("Success")
    });
});

router.post("/login", async (req, res) => {
    const {username, password} = req.body;

    const user = await User.findOne({where : {username : username}});
    if(!user) {
        return res.json({error: "User doesn't exist"});
    }

    bcrypt.compare(password, user.password).then((isMatch) => {
        if(!isMatch) return res.json({error: "Wrong password"});

        const accessToken = sign({username: user.username, id: user.id}, 
            "secret");
        return res.json({
            token: accessToken,
            username: user.username,
            id: user.id,
        });
    })
})

router.get("/auth", validateToken, (req, res) => {
    res.json(req.user)
}) 

router.get("/profile/:id", async (req, res) => {
    const id = req.params.id;
    
    const basicInfo = await User.findByPk(id, {
        attributes: {exclude: ['password']}
    })

    res.json(basicInfo);
})

module.exports = router;