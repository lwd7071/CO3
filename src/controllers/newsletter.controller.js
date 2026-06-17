const newsletterModel = require('../models/newsletter.model');
const db = require('../config/db');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const subscribe = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
      const error = new Error('Email khong hop le.');
      error.status = 400;
      return next(error);
    }

    const existing = await newsletterModel.findByEmail(db, email);

    if (existing) {
      const err = new Error('Email nay da dang ky nhan ban tin roi.');
      err.status = 400;
      return next(err);
    }

    await newsletterModel.create(db, email);
    res.status(201).json({
      success: true,
      message: 'Dang ky nhan ban tin thanh cong!',
      data: { email }
    });
  } catch (err) {
    next(err);
  }
};

const unsubscribe = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
      const error = new Error('Email khong hop le.');
      error.status = 400;
      return next(error);
    }

    const existing = await newsletterModel.findByEmail(db, email);
    if (!existing) {
      const err = new Error('Email nay chua dang ky nhan ban tin.');
      err.status = 404;
      return next(err);
    }

    await newsletterModel.deleteByEmail(db, email);
    res.json({
      success: true,
      message: 'Huy dang ky nhan ban tin thanh cong.',
      data: { email }
    });
  } catch (err) {
    next(err);
  }
};

const listSubscribers = async (req, res, next) => {
  try {
    const subscribers = await newsletterModel.findMany(db);
    res.json({
      success: true,
      data: subscribers
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  subscribe,
  unsubscribe,
  listSubscribers
};
