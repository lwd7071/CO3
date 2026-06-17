const aboutModel = require('../models/about.model');
const db = require('../config/db');

const formatAbout = (about) => {
  if (!about) return null;

  let socialLinks = {};
  try {
    socialLinks = typeof about.social_links === 'string'
      ? JSON.parse(about.social_links)
      : (about.social_links || {});
  } catch (e) {
    socialLinks = {};
  }

  return {
    id: about.id,
    bio: about.bio,
    avatar_url: about.avatar_url,
    social_links: socialLinks
  };
};

const getAbout = async (req, res, next) => {
  try {
    const about = await aboutModel.find(db);
    if (!about) {
      const error = new Error('Khong tim thay thong tin gioi thieu.');
      error.status = 404;
      return next(error);
    }

    res.json({
      success: true,
      data: formatAbout(about)
    });
  } catch (err) {
    next(err);
  }
};

const updateAbout = async (req, res, next) => {
  try {
    const { bio, avatar_url, social_links } = req.body;

    const payload = {};

    if (bio !== undefined) {
      if (bio !== null && typeof bio !== 'string') {
        const error = new Error('Bio phai la chuoi ky tu.');
        error.status = 400;
        return next(error);
      }
      payload.bio = bio;
    }

    if (avatar_url !== undefined) {
      if (avatar_url !== null && typeof avatar_url !== 'string') {
        const error = new Error('Avatar URL phai la chuoi ky tu.');
        error.status = 400;
        return next(error);
      }
      payload.avatar_url = avatar_url;
    }

    if (social_links !== undefined) {
      if (social_links !== null && typeof social_links !== 'object') {
        const error = new Error('Social links phai la mot object.');
        error.status = 400;
        return next(error);
      }
      payload.social_links = social_links ? JSON.stringify(social_links) : null;
    }

    if (Object.keys(payload).length > 0) {
      await aboutModel.update(db, payload);
    }

    const updatedAbout = await aboutModel.find(db);

    res.json({
      success: true,
      message: 'Cap nhat thong tin gioi thieu thanh cong.',
      data: formatAbout(updatedAbout)
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAbout,
  updateAbout
};
