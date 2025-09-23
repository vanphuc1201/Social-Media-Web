const express = require("express");
const router = express.Router();
const { Post, Like, Comment } = require("../models");
const { where } = require("sequelize");
const { validateToken } = require("../middlewares/AuthMiddlewares");

router.get("/", validateToken, async (req, res) => {
    const listOfPosts = await Post.findAll({
        include: [
            { model: Like },     // include likes
            { model: Comment }   // include comments
        ]
    });
    const likedPosts = await Like.findAll({
        where: {
            UserId: req.user.id
        }
    })
    res.json({ listOfPosts: listOfPosts, likedPosts: likedPosts });
});

router.get("/byId/:id", async (req, res) => {
    const id = req.params.id;
    const post = await Post.findByPk(id, {
        include: [
            { model: Like },     // include likes
            { model: Comment }   // include comments
        ]
    });
    res.json(post);
})

router.get("/prf/:id", async (req, res) => {
    const id = req.params.id;
    const listOfPost = await Post.findAll({
        where: {
            UserId: id
        },
        include: [Like, Comment]
    });

    res.json(listOfPost);
})

router.post("/", validateToken, async (req, res) => {
    const post = req.body;
    post.username = req.user.username;
    post.UserId = req.user.id;
    await Post.create(post);

    res.json(post);
});

router.put("/title", validateToken, async (req, res) => {
    const { title, id } = req.body;
    await Post.update({ title: title }, { where: { id: id } })
    res.json(title);
})

router.put("/body", validateToken, async (req, res) => {
    const { postText, id } = req.body;
    await Post.update({ postText: postText }, { where: { id: id } })
    res.json(postText);
})

router.delete(`/:id`, validateToken, async (req, res) => {
    const postId = req.params.id;
    await Post.destroy({
        where: {
            id: postId
        }
    })

    res.json("delete");
})



module.exports = router;