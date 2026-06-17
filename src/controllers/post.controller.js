const postModel = require('../models/post.model');
const db = require('../config/db');

const listPosts = async (req, res, next) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;

    if (page < 1) page = 1;
    if (limit < 1) limit = 10;

    const posts = await postModel.findMany(db, { page, limit });
    const total = await postModel.countMany(db);

    res.json({
      success: true,
      data: posts,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

const getPostBySlug = async (req, res, next) => {
  try {
    const post = await postModel.findBySlug(db, req.params.slug);
    if (!post) {
      const error = new Error('Khong tim thay bai viet nay.');
      error.status = 404;
      return next(error);
    }

    res.json({
      success: true,
      data: post
    });
  } catch (err) {
    next(err);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await postModel.findById(db, req.params.id);
    if (!post) {
      const error = new Error('Khong tim thay bai viet nay.');
      error.status = 404;
      return next(error);
    }

    res.json({
      success: true,
      data: post
    });
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, slug, content, excerpt, thumbnail_url } = req.body;

    if (!title || typeof title !== 'string' || title.length < 3) {
      const error = new Error('Tieu de phai co it nhat 3 ky tu.');
      error.status = 400;
      return next(error);
    }

    const slugRegex = /^[a-z0-9-]+$/;
    if (!slug || typeof slug !== 'string' || !slugRegex.test(slug)) {
      const error = new Error('Slug khong hop le (chi dung chu thuong, so va dau gach ngang).');
      error.status = 400;
      return next(error);
    }

    if (!content || typeof content !== 'string' || content.length < 10) {
      const error = new Error('Noi dung phai co it nhat 10 ky tu.');
      error.status = 400;
      return next(error);
    }

    const existingPost = await postModel.findBySlug(db, slug);
    if (existingPost) {
      const error = new Error('Slug bai viet da ton tai.');
      error.status = 400;
      return next(error);
    }

    const insertId = await postModel.create(db, { title, slug, content, excerpt, thumbnail_url });
    const newPost = await postModel.findById(db, insertId);

    res.status(201).json({
      success: true,
      message: 'Tao bai viet thanh cong.',
      data: newPost
    });
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const { title, slug, content, excerpt, thumbnail_url } = req.body;
    const { id } = req.params;

    const existingPost = await postModel.findById(db, id);
    if (!existingPost) {
      const error = new Error('Khong tim thay bai viet de cap nhat.');
      error.status = 404;
      return next(error);
    }

    const payload = {};

    if (title !== undefined) {
      if (typeof title !== 'string' || title.length < 3) {
        const error = new Error('Tieu de phai co it nhat 3 ky tu.');
        error.status = 400;
        return next(error);
      }
      payload.title = title;
    }

    if (slug !== undefined) {
      const slugRegex = /^[a-z0-9-]+$/;
      if (typeof slug !== 'string' || !slugRegex.test(slug)) {
        const error = new Error('Slug khong hop le.');
        error.status = 400;
        return next(error);
      }
      if (slug !== existingPost.slug) {
        const slugPost = await postModel.findBySlug(db, slug);
        if (slugPost) {
          const error = new Error('Slug bai viet da ton tai.');
          error.status = 400;
          return next(error);
        }
      }
      payload.slug = slug;
    }

    if (content !== undefined) {
      if (typeof content !== 'string' || content.length < 10) {
        const error = new Error('Noi dung phai co it nhat 10 ky tu.');
        error.status = 400;
        return next(error);
      }
      payload.content = content;
    }

    if (excerpt !== undefined) payload.excerpt = excerpt;
    if (thumbnail_url !== undefined) payload.thumbnail_url = thumbnail_url;

    if (Object.keys(payload).length > 0) {
      await postModel.update(db, id, payload);
    }

    const updatedPost = await postModel.findById(db, id);

    res.json({
      success: true,
      message: 'Cap nhat bai viet thanh cong.',
      data: updatedPost
    });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const existingPost = await postModel.findById(db, req.params.id);
    if (!existingPost) {
      const error = new Error('Khong tim thay bai viet de xoa.');
      error.status = 404;
      return next(error);
    }

    await postModel.deleteById(db, req.params.id);
    res.json({
      success: true,
      message: 'Xoa bai viet thanh cong.'
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
