const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(cors());

const db = require("./models");

// endpoint
const postRouter = require("./routes/Post");
app.use("/posts", postRouter);

const commentRouter = require("./routes/Comment");
app.use("/comment", commentRouter);

const userRouter = require("./routes/User");
app.use("/auth", userRouter);

const likeRouter = require("./routes/Like");
app.use("/like", likeRouter);

db.sequelize.sync({ alter: true }).then(() => {
        app.listen(3001, () => {
        console.log("server running on port 3001");
    });
})
