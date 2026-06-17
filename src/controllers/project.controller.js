const projectModel = require('../models/project.model');
const db = require('../config/db');

const formatProject = (project) => {
  if (!project) return null;
  return {
    ...project,
    tech_stack: project.tech_stack ? project.tech_stack.split(',').map(t => t.trim()) : []
  };
};

const listProjects = async (req, res, next) => {
  try {
    const projects = await projectModel.findMany(db);
    res.json({
      success: true,
      data: projects.map(formatProject)
    });
  } catch (err) {
    next(err);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const project = await projectModel.findById(db, req.params.id);
    if (!project) {
      const error = new Error('Khong tim thay du an nay.');
      error.status = 404;
      return next(error);
    }

    res.json({
      success: true,
      data: formatProject(project)
    });
  } catch (err) {
    next(err);
  }
};

const createProject = async (req, res, next) => {
  try {
    const { name, description, tech_stack, github_link, thumbnail } = req.body;

    if (!name || typeof name !== 'string' || name.length < 3) {
      const error = new Error('Ten du an phai co it nhat 3 ky tu.');
      error.status = 400;
      return next(error);
    }

    const insertId = await projectModel.create(db, { name, description, tech_stack, github_link, thumbnail });
    const newProject = await projectModel.findById(db, insertId);

    res.status(201).json({
      success: true,
      message: 'Tao du an thanh cong.',
      data: formatProject(newProject)
    });
  } catch (err) {
    next(err);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const { name, description, tech_stack, github_link, thumbnail } = req.body;
    const { id } = req.params;

    const existingProject = await projectModel.findById(db, id);
    if (!existingProject) {
      const error = new Error('Khong tim thay du an de cap nhat.');
      error.status = 404;
      return next(error);
    }

    const payload = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || name.length < 3) {
        const error = new Error('Ten du an phai co it nhat 3 ky tu.');
        error.status = 400;
        return next(error);
      }
      payload.name = name;
    }

    if (description !== undefined) payload.description = description;
    if (tech_stack !== undefined) payload.tech_stack = tech_stack;
    if (github_link !== undefined) payload.github_link = github_link;
    if (thumbnail !== undefined) payload.thumbnail = thumbnail;

    if (Object.keys(payload).length > 0) {
      await projectModel.update(db, id, payload);
    }

    const updatedProject = await projectModel.findById(db, id);

    res.json({
      success: true,
      message: 'Cap nhat du an thanh cong.',
      data: formatProject(updatedProject)
    });
  } catch (err) {
    next(err);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const existingProject = await projectModel.findById(db, req.params.id);
    if (!existingProject) {
      const error = new Error('Khong tim thay du an de xoa.');
      error.status = 404;
      return next(error);
    }

    await projectModel.deleteById(db, req.params.id);
    res.json({
      success: true,
      message: 'Xoa du an thanh cong.'
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};
