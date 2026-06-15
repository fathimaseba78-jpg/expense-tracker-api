const express = require("express");
const app = express();
app.use(express.json());
let expenses = [];
app.get("/expenses",(req,res) => {
    res.json(expenses);
});
app.get("/expenses/:id",(req,res)=>{
    const expense = expenses.find(
        exp => exp.id == req.params.id
    );
    if (!expense){
        return res.status(404).json({message: "expense not found"});
    }
    res.json(expense);
});
app.post("/expenses",(req,res) => {
    const newExpense ={
        id: Date.now(),
        title: req.body.title,
        amount: req.body.amount
    };
    expenses.push(newExpense);
    res.json(newExpense);
});
app.get("/",(req,res) => {
    res.send("Expense Tracker API");
});
app.put("/expenses/:id",(req,res) => {
    const expense = expense.find(exp => exp.id == req.params.id);
    if(!expense){
        return res.status(404).json({
            message: "expense not found"
        });
    }
    expense.title = req.body.title;
    expense.amount = req.body.amount;
    res.json(expense);
});
app.delete("/expenses/:id", (req,res) =>{
    expenses= expenses.filter(
        exp => exp.id != req.params.id
    );
    res.json({
        message: "expense deleted"
    });
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});