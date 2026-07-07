const express = require("express");

const app = express();

app.use(express.json());

let students = ["Aryan", "Rahul", "Mohit"];


app.post("/students", (req, res) => {
    const { name } = req.body;

    students.push(name);

    res.json({
        message: "Student Added",
        students
    });
});


app.get("/students", (req, res) => {
    res.json(students);
});


app.put("/students/:index", (req, res) => {

    const index = req.params.index;
    const { name } = req.body;

    students[index] = name;

    res.json({
        message: "Updated",
        students
    });

});



app.delete("/students/:index", (req, res) => {

    const index = req.params.index;

    students.splice(index,1);

    res.json({
        message:"Deleted",
        students
    });

});

app.listen(5000, () => {
    console.log("Server Running");
});