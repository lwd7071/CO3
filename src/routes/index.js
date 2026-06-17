const express = require('express');
const router = express.Router();

const postRoutes = require('./post.route');
const projectRoutes = require('./project.route');
const newsletterRoutes = require('./newsletter.route');
const aboutRoutes = require('./about.route');

router.use('/posts', postRoutes);
router.use('/projects', projectRoutes);
router.use('/newsletter', newsletterRoutes);
router.use('/about', aboutRoutes);

module.exports = router;
