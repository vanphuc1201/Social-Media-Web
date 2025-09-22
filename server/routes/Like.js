const express = require("express");
const router = express.Router();
const {validateToken} = require("../middlewares/AuthMiddlewares");
const {Like} = require("../models");

router.post("/like", validateToken, async (req, res) => {
    const {PostId} = req.body;
    const UserId = req.user.id;

    const found = await Like.findOne({where : {PostId: PostId, UserId: UserId}})

    if(!found) {
    await Like.create({PostId: PostId, UserId: UserId});
    res.json({like: true});
    } else {
        await Like.destroy({
            where : {PostId: PostId, UserId: UserId}
        })
        res.json({like:false});
    }
})

module.exports = router;