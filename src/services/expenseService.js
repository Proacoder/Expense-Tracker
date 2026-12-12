import pool from "../config/db.js";

// Shared column list. to_char returns the date as a plain "YYYY-MM-DD" string.
const COLUMNS = `id, title, amount, category, to_char(date, 'YYYY-MM-DD') AS date`;

export async function getAllExpenses() {
    const result = await pool.query(
        `SELECT ${COLUMNS} FROM expenses ORDER BY date DESC, id DESC`
    );
    return result.rows;
}

export async function getExpenseById(id) {
    const result = await pool.query(
        `SELECT ${COLUMNS} FROM expenses WHERE id = $1`,
        [id]
    );
    return result.rows[0];
}

export async function createExpense(title, amount, category, date) {
    const result = await pool.query(
        `INSERT INTO expenses (title, amount, category, date)
         VALUES ($1, $2, $3, $4)
         RETURNING ${COLUMNS}`,
        [title, amount, category, date]
    );
    return result.rows[0];
}

export async function updateExpense(id, title, amount, category, date) {
    const result = await pool.query(
        `UPDATE expenses
         SET title = $1, amount = $2, category = $3, date = $4
         WHERE id = $5
         RETURNING ${COLUMNS}`,
        [title, amount, category, date, id]
    );
    return result.rows[0];
}

export async function deleteExpense(id) {
    const result = await pool.query(
        `DELETE FROM expenses WHERE id = $1 RETURNING ${COLUMNS}`,
        [id]
    );
    return result.rows[0];
}