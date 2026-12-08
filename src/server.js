import express from "express";
import expenseRoutes from "./routes/expenseRoutes.js";

const app = express();
const PORT = 3000;

//middleware
app.use(express.json());

//basic health check route
app.get("/", (req,res)=>{
    res.status(200).json({
        message: "Expense Tracker API is running"
    });
});

//Expense routes
app.use("/api/expenses",expenseRoutes);

//start server
app.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
});