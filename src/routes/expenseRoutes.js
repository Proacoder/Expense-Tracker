import express from "express";
import {
    getAllExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense
} from "../services/expenseService.js";

const router = express.Router();

function validateExpense(req, res, next) {
    const { title, amount, category, date } = req.body;

    if (typeof title !== "string" || !title.trim() || title.trim().length > 100) {
        return res.status(400).json({
            message: "Title must be between 1 and 100 characters"
        });
    }

    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({
            message: "Amount must be a positive number"
        });
    }

    if (typeof category !== "string" || !category.trim() || category.trim().length > 50) {
        return res.status(400).json({
            message: "Category must be between 1 and 50 characters"
        });
    }

    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({
            message: "Date must be in YYYY-MM-DD format"
        });
    }

    req.body.title = title.trim();
    req.body.category = category.trim();

    next();
}

function validateId(req, res, next) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid expense ID."
        });
    }
    req.params.id = id;
    next();
}

// GET all expenses
router.get("/", async (req, res) => {
    try {
        const expenses = await getAllExpenses();
        res.status(200).json(expenses);
    } catch (error) {
        console.error("Expense API error:", error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// GET one expense
router.get("/:id", validateId, async (req, res) => {
    try {
        const expense = await getExpenseById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json(expense);
    } catch (error) {
        console.error("Expense API error:", error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// POST: Create an expense
router.post("/", validateExpense, async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;

        const expense = await createExpense(title, amount, category, date);

        res.status(201).json(expense);
    } catch (error) {
        console.error("Expense API error:", error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// PUT: Update an expense
router.put("/:id", validateId, validateExpense, async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;

        const expense = await updateExpense(
            req.params.id,
            title,
            amount,
            category,
            date
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json(expense);
    } catch (error) {
        console.error("Expense API error:", error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// DELETE: Delete an expense
router.delete("/:id", validateId, async (req, res) => {
    try {
        const expense = await deleteExpense(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully",
            expense
        });
    } catch (error) {
        console.error("Expense API error:", error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
});

export default router;