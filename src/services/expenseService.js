import pool from "../config/db.js";

export async function getAllExpenses(){
    const result = await pool.query(
        "SELECT * FROM expenses ORDER BY id DESC"
    );
    return result.rows;
}

export async function getExpenseById(id){
    const result = await pool.query(
        "SELECT * FROM expenses WHERE id = $1",
        [id]
    );
    return result.rows[0];
}


// Create a new expense
export async function createExpense(title, amount, category) {
    const result = await pool.query(
        `INSERT INTO expenses (title, amount, category)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [title, amount, category]
    );

    return result.rows[0];
}

// Update an existing expense
export async function updateExpense(id, title, amount, category) {
    const result = await pool.query(
        `UPDATE expenses
         SET title = $1, amount = $2, category = $3
         WHERE id = $4
         RETURNING *`,
        [title, amount, category, id]
    );

    return result.rows[0];
}

// Delete an expense
export async function deleteExpense(id) {
    const result = await pool.query(
        "DELETE FROM expenses WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
}
