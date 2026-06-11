import express from "express";
const router = express.Router();
import User from "../models/User.js";

router.post("/set-balance", async (req, res) => {
  try {
    const { initialBalance } = req.body;

    if (initialBalance === undefined || initialBalance === null) {
      return res
        .status(400)
        .json({ success: false, message: "Initial balance is required." });
    }
    if (typeof initialBalance !== "number") {
      return res
        .status(400)
        .json({ success: false, message: "Initial balance must be a number." });
    }
    if (initialBalance < 0) {
      return res.status(400).json({
        success: false,
        message: "Initial balance cannot be negative.",
      });
    }

    const newUser = new User({
      initialBalance: initialBalance,
      currentBalance: initialBalance,
      transactions: [],
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "User and balance created successfully.",
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error occurred while setting balance.",
      error: error.message,
    });
  }
});
// POST /add-balance (Income)
router.post("/add-balance", async (req, res) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({ success: false, message: "Invalid data." });
    }

    const user = await User.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found." });

    user.currentBalance += amount;
    user.transactions.push({ type: "income", amount, date: new Date() });
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /add-expense (Expense)
router.post("/add-expense", async (req, res) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({ success: false, message: "Invalid data." });
    }

    const user = await User.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found." });

    // Check if sufficient funds
    if (user.currentBalance < amount) {
      return res
        .status(400)
        .json({ success: false, message: "Insufficient funds." });
    }

    user.currentBalance -= amount;
    user.transactions.push({ type: "expense", amount, date: new Date() });
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /balance
router.get("/balance", async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "UserId is required." });
    }

    const user = await User.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found." });

    res.status(200).json({
      success: true,
      balance: user.currentBalance,
      transactions: user.transactions,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
export default router;
