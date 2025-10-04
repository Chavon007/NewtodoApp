import express from "express";
import Todo from "./model.js";

const router = express.Router();

//create a task
router.post("/tasks", async (req, res) => {
  try {
    const task = new Todo({ task: req.body.task });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.log(errr);
  }
});

//get the tasks

router.get("/tasks", async (req, res) => {
  try {
    const task = await Todo.find();
    res.status(200).json(task);
  } catch (err) {
    console.log(err);
  }
});

export default router;
