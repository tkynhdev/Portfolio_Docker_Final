const Message = require("../models/Message");
const { sendSuccess, sendError } = require("../utils/response");

// POST /api/messages  — public (anyone can send)
const sendMessage = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return sendError(res, "Name, email, and message are required");
    }

    const newMessage = await Message.create({ name, email, message });
    return sendSuccess(res, "Message sent successfully", newMessage, 201);
  } catch (err) {
    next(err);
  }
};

// GET /api/messages  — admin only
const getAllMessages = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, unread } = req.query;
    const filter = {};
    if (unread === "true") filter.isRead = false;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Message.countDocuments(filter);
    const messages = await Message.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    return sendSuccess(res, "Messages fetched", {
      messages,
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

// PATCH /api/messages/:id/read  — admin only
const markAsRead = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!message) return sendError(res, "Message not found", 404);
    return sendSuccess(res, "Message marked as read", message);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/messages/:id  — admin only
const deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) return sendError(res, "Message not found", 404);
    return sendSuccess(res, "Message deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = { sendMessage, getAllMessages, markAsRead, deleteMessage };
