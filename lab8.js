const express = require('express');
const app = express();
app.use(express.json());

const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// Task 5: POST /posts
app.post("/posts", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {       
        return res.status(400).json({ error: "Title and content are required" });
    }

    const newPost = {
        id: nextPostId++,
        title,
        content,
        comments: []
    };

    posts.push(newPost);    
    res.status(200).json(newPost);
});

// Task 2: GET /posts
app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

// Task 3a: GET /posts/:id
app.get("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ error: "Post not found" });
    }

    res.status(200).json(post);
});

// Task 3b: PUT /posts/:id
app.put("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const postIndex = posts.findIndex(p => p.id === id);

    if (postIndex === -1) {
        return res.status(404).json({ error: "Post not found" });
    }

    const { title, content } = req.body;
    if (title == null || content == null) {
        return res.status(400).json({ error: "Title and content are required" });
    }

    posts[postIndex].title = title;
    posts[postIndex].content = content;

    res.status(200).json(posts[postIndex]);
});

// Task 4: DELETE /posts/:id
app.delete("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const postIndex = posts.findIndex(p => p.id === id);

    if (postIndex === -1) {
        return res.status(404).json({ error: "Post not found" });
    }

    const [deletedPost] = posts.splice(postIndex, 1);
    res.status(200).json({ message: "Post deleted successfully", post: deletedPost });
});

// Task 6: GET /posts/:id/comments
app.get("/posts/:id/comments", (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ error: "Post not found" });
    }

    res.status(200).json(post.comments);
});

// Task 7: POST /posts/:id/comments
app.post("/posts/:id/comments", (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ error: "Post not found" });
    }

    const { comment } = req.body;
    if (!comment) {
        return res.status(400).json({ error: "Comment is required" });
    }

    const newComment = {
        id: nextCommentId++,
        text: comment
    };

    post.comments.push(newComment);
    res.status(201).json(newComment);
});

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

module.exports = app;