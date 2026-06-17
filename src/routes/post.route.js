const express = require('express');
const router = express.Router();
const postController = require('../controllers/post.controller');

router.get('/', postController.listPosts);
router.get('/id/:id', postController.getPostById);
router.get('/:slug', postController.getPostBySlug);
router.post('/', postController.createPost);
router.put('/:id', postController.updatePost);
router.delete('/:id', postController.deletePost);

module.exports = router;
