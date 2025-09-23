const express = require("express");
const router = express.Router();
const {Comment} = require("../models");
const {validateToken} = require("../middlewares/AuthMiddlewares");
const { where } = require("sequelize");

router.get("/:postId", async (req, res) => {
    const postId = req.params.postId;
    const comment = await Comment.findAll({
        where: {PostId: postId},
    })
    res.json(comment);
});

router.post("/",validateToken, async (req, res) => {
    const comment = req.body;
    const username = req.user.username;
    const id = req.user.id;
    comment.username = username;
    comment.UserId = id;
    const createdComment = await Comment.create(comment);
    res.json(createdComment);
})

router.delete("/:commentId", validateToken, async(req, res) => {
    const commentId = req.params.commentId;

    await Comment.destroy({
        where: {
            id: commentId
        }
    })

    res.json("Delete successful")
})

module.exports = router;