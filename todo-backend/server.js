const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// ✅ MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/mern-app')
  .then(() => console.log('DB Connected!'))
  .catch((err) => console.log(err));

// ✅ Schema
const todoSchema = new mongoose.Schema({
  title: {
    required: true,            
    type: String
  },
  description: String
});

// ✅ Model
const Todo = mongoose.model('Todo', todoSchema);

// ✅ POST
app.post('/todos', async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newTodo = new Todo({ title, description });
    await newTodo.save();

    res.status(201).json(newTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// ✅ GET
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// ✅ UPDATE
app.put('/todos/:id', async (req, res) => {
  try {
    const { title, description } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// ✅ DELETE
app.delete('/todos/:id', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// ✅ PORT FIXED
const port = 4000;
app.listen(port, () => {
  console.log("Server running on http://localhost:" + port);
});