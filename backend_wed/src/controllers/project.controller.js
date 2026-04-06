const Project = require("../models/Project");
const { sendSuccess, sendError } = require("../utils/response");

// GET /api/projects  — public, supports ?search=&tech=&page=&limit=
const getAllProjects = async (req, res, next) => {
  try {
    const { search, tech, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }

    if (tech) {
      // tech can be comma-separated: ?tech=React,Node.js
      const techArray = tech.split(",").map((t) => t.trim());
      filter.techStack = { $in: techArray };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Project.countDocuments(filter);
    const projects = await Project.find(filter)
      .populate("author", "username fullName avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    return sendSuccess(res, "Projects fetched", {
      projects,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/projects/:id  — public
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate(
      "author",
      "username fullName avatar"
    );
    if (!project) return sendError(res, "Project not found", 404);
    return sendSuccess(res, "Project fetched", project);
  } catch (err) {
    next(err);
  }
};

// POST /api/projects  — auth required
const createProject = async (req, res, next) => {
  try {
    const { title, description, techStack, githubLink, demoLink, image, featured } = req.body;

    if (!title || !description) {
      return sendError(res, "Title and description are required");
    }

    const project = await Project.create({
      title,
      description,
      techStack: techStack || [],
      githubLink: githubLink || "",
      demoLink: demoLink || "",
      image: image || "",
      featured: featured || false,
      author: req.user._id,
    });

    return sendSuccess(res, "Project created", project, 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/projects/:id  — auth required, owner only
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return sendError(res, "Project not found", 404);

    if (project.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return sendError(res, "Not authorized to update this project", 403);
    }

    const allowedFields = ["title", "description", "techStack", "githubLink", "demoLink", "image", "featured"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) project[field] = req.body[field];
    });

    await project.save();
    return sendSuccess(res, "Project updated", project);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/projects/:id  — auth required, owner or admin
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return sendError(res, "Project not found", 404);

    if (project.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return sendError(res, "Not authorized to delete this project", 403);
    }

    await project.deleteOne();
    return sendSuccess(res, "Project deleted");
  } catch (err) {
    next(err);
  }
};

// GET /api/projects/my  — auth required
const getMyProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ author: req.user._id }).sort({ createdAt: -1 });
    return sendSuccess(res, "My projects fetched", projects);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getMyProjects,
};
