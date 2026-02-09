const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Save files to the 'uploads' directory
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB max file size for better quality
    },
    fileFilter: (req, file, cb) => {
        const fileTypes = /jpeg|jpg|png|gif|webp/;
        const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = fileTypes.test(file.mimetype);
        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error('Images only!'));
        }
    }
});

// @route   GET api/posts
// @desc    Get all community posts
// @access  Public
router.get('/', async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            const defaultPosts = [
                { _id: 'p1', username: 'TravelerJoe', caption: 'Sunset in Mirissa!', location: 'Mirissa', image: 'https://images.unsplash.com/photo-1512100356956-c1227c331f01?w=500', likes: 24, comments: [] },
                { _id: 'p2', username: 'LankaLover', caption: 'Best tea in Ella', location: 'Ella', image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=500', likes: 45, comments: [] }
            ];
            return res.json(global.mockPosts || defaultPosts);
        }
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: err.message });
    }
});

// @route   POST api/posts
// @desc    Create a new post
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            const newPost = { ...req.body, _id: 'demo-p-' + Date.now(), likes: 0, comments: [] };
            global.mockPosts = [newPost, ...(global.mockPosts || [])];
            return res.json(newPost);
        }

        const newPost = new Post({
            ...req.body,
            user: req.user.id,
            username: req.user.name || "Traveler",
            userAvatar: req.user.profilePicture || "",
            image: req.file ? `/uploads/${req.file.filename}` : req.body.image
        });

        if (!newPost.image) {
            return res.status(400).json({ message: 'Image is required' });
        }

        await newPost.save();
        res.json(newPost);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server Error: ' + err.message });
    }
});

// @route   PUT api/posts/:id/like
// @desc    Like a post
router.put('/:id/like', authMiddleware, async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            return res.json(Math.floor(Math.random() * 100));
        }
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ msg: 'Post not found' });

        post.likes += 1;
        await post.save();
        res.json(post.likes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/posts/:id/comment
// @desc    Comment on a post
router.post('/:id/comment', authMiddleware, async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            return res.json([{ text: req.body.text, user: 'Demo User', userId: 'demo-user-id', date: Date.now() }]);
        }
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ msg: 'Post not found' });

        const newComment = {
            userId: req.user.id,
            text: req.body.text,
            user: req.user.name || "Anonymous",
            date: Date.now()
        };

        post.comments.unshift(newComment);
        await post.save();
        res.json(post.comments);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server Error: ' + err.message });
    }
});

// @route   DELETE api/posts/:id/comment/:commentId
// @desc    Delete a comment from a post
router.delete('/:id/comment/:commentId', authMiddleware, async (req, res) => {
    try {
        if (process.env.DEMO_MODE === 'true') {
            return res.json([]);
        }
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ msg: 'Post not found' });

        // Find the comment
        const comment = post.comments.id(req.params.commentId);
        if (!comment) {
            return res.status(404).json({ msg: 'Comment not found' });
        }

        // Check if the user owns the comment
        if (comment.userId.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'Not authorized to delete this comment' });
        }

        // Remove the comment
        comment.remove();
        await post.save();
        res.json(post.comments);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server Error: ' + err.message });
    }
});

module.exports = router;
