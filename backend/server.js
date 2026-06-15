require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// =========================================================================
// 1. CLOUD STORAGE CONFIGURATION (CLOUDINARY)
// =========================================================================
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'mtune_raw_tracks',
        resource_type: 'video' // 'video' handles both audio and video in Cloudinary
    },
});
const uploadProcessor = multer({ storage: storage });

// =========================================================================
// 2. MONGODB DATABASE CONNECTION & SCHEMAS
// =========================================================================
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('✅ Connected to MTune MongoDB Atlas'))
    .catch(err => console.error('Database connection error:', err));

// User Schema
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    handle: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: String,
    gear: String,
    bio: String
});
const User = mongoose.model('User', UserSchema);

// Post Schema
const PostSchema = new mongoose.Schema({
    authorHandle: String,
    authorName: String,
    role: String,
    instrument: String,
    text: String,
    audioUrl: String,
    public_id: String, // To delete from Cloudinary later
    likes: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});
const Post = mongoose.model('Post', PostSchema);

// =========================================================================
// 3. AUTHENTICATION APIs (SIGNUP & LOGIN)
// =========================================================================
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, handle, password, role, gear, bio } = req.body;
        
        // Check if user exists
        const existingUser = await User.findOne({ handle });
        if (existingUser) return res.status(400).json({ success: false, message: 'Handle already taken.' });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({ name, handle, password: hashedPassword, role, gear, bio });
        await newUser.save();

        res.status(201).json({ success: true, message: 'Artist registered successfully.' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { handle, password } = req.body;
        const user = await User.findOne({ handle });
        if (!user) return res.status(400).json({ success: false, message: 'Artist not found.' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: 'Invalid passphrase.' });

        // Generate Token
        const token = jwt.sign({ id: user._id, handle: user.handle }, process.env.JWT_SECRET, { expiresIn: '7d' });
        
        res.status(200).json({ success: true, token, user: { name: user.name, handle: user.handle, role: user.role, gear: user.gear, bio: user.bio } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// =========================================================================
// 4. GLOBAL FEED APIs (UPLOAD, FETCH, DELETE)
// =========================================================================
app.post('/api/posts/upload-track', uploadProcessor.single('audioBlob'), async (req, res) => {
    try {
        const newPost = new Post({
            authorHandle: req.body.handle,
            authorName: req.body.author,
            role: req.body.role,
            instrument: req.body.instrument,
            text: req.body.text,
            audioUrl: req.file.path, // Cloudinary secure URL
            public_id: req.file.filename // Cloudinary ID
        });
        await newPost.save();
        res.status(201).json({ success: true, data: newPost });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to upload track.', error: error.message });
    }
});

app.get('/api/posts', async (req, res) => {
    try {
        // Fetch all posts, newest first
        const posts = await Post.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: posts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.delete('/api/posts/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ success: false, message: 'Post not found.' });

        // Delete audio from Cloudinary permanently
        await cloudinary.uploader.destroy(post.public_id, { resource_type: 'video' });
        
        // Delete post from MongoDB
        await post.deleteOne();
        res.status(200).json({ success: true, message: 'Track deleted permanently.' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.listen(PORT, () => console.log(`🚀 MTune Server running on port ${PORT}`));