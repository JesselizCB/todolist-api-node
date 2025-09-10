const express = require('express');
const cors = require('cors');
const db = require('./database');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Obtener todas las tareas
app.get('/tasks', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) {
      res.status(400).json({"error":err.message});
      return;
    }
    res.json({
      "message":"success",
      "data":rows
    })
  });
});

// Crear una nueva tarea
app.post('/tasks', (req, res) => {
  const { title, completed } = req.body;
  db.run(`INSERT INTO tasks (title, completed) VALUES (?, ?)`, [title, completed], function(err) {
    if (err) {
      res.status(400).json({"error": err.message})
      return;
    }
    res.status(201).json({
      "message": "success",
      "id": this.lastID
    });
  });
});

// Actualizar una tarea
app.put('/tasks/:id', (req, res) => {
  const { title, completed } = req.body;
  db.run(
    `UPDATE tasks SET title = ?, completed = ? WHERE id = ?`,
    [title, completed, req.params.id],
    function (err) {
      if (err) {
        res.status(400).json({"error": res.message})
        return;
      }
      res.json({
        "message": "success",
        "changes": this.changes
      });
    }
  );
});

// Eliminar una tarea
app.delete('/tasks/:id', (req, res) => {
  db.run(
    'DELETE FROM tasks WHERE id = ?',
    req.params.id,
    function (err) {
      if (err) {
        res.status(400).json({"error": res.message})
        return;
      }
      res.json({ "message": "deleted", changes: this.changes });
    }
  );
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});