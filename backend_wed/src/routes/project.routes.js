const router = require("express").Router();
const {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getMyProjects,
} = require("../controllers/project.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

// GET / và POST / — tách để public list + private create
router.get("/", getAllProjects);
router.post("/", verifyToken, createProject);
// Phải đứng trước /:id để không coi "user" là id
router.get("/user/my", verifyToken, getMyProjects);

router.get("/:id", getProjectById);
router.put("/:id", verifyToken, updateProject);
router.delete("/:id", verifyToken, deleteProject);

module.exports = router;
