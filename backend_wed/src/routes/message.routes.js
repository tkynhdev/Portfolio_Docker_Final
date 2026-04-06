const router = require("express").Router();
const {
  sendMessage,
  getAllMessages,
  markAsRead,
  deleteMessage,
} = require("../controllers/message.controller");
const { verifyToken, isAdmin } = require("../middlewares/auth.middleware");

// Public — anyone can send a contact message
router.post("/", sendMessage);

// Admin only
router.get("/", verifyToken, isAdmin, getAllMessages);
router.patch("/:id/read", verifyToken, isAdmin, markAsRead);
router.delete("/:id", verifyToken, isAdmin, deleteMessage);

module.exports = router;
