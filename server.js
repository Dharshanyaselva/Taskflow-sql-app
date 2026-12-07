const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Creates database.sqlite automatically in your folder
const db = new sqlite3.Database('./database.sqlite');

// Create table and seed sample data if empty
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'General',
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.get('SELECT COUNT(*) AS count FROM tasks', (err, row) => {
    if (row && row.count === 0) {
      db.run(`INSERT INTO tasks (title, category, status) VALUES 
        ('Design responsive CSS grid', 'Frontend', 'Completed'),
        ('Write CRUD SQL queries', 'Database', 'In Progress'),
        ('Connect Express API to UI', 'Backend', 'Pending')`);
    }
  });
});

// GET: Fetch all tasks
app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST: Add a new task
app.post('/api/tasks', (req, res) => {
  const { title, category } = req.body;
  db.run(
    'INSERT INTO tasks (title, category) VALUES (?, ?)',
    [title, category],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, category, status: 'Pending' });
    }
  );
});

// PUT: Mark task as completed
app.put('/api/tasks/:id', (req, res) => {
  db.run("UPDATE tasks SET status = 'Completed' WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.sendStatus(200);
  });
});

// DELETE: Remove a task
app.delete('/api/tasks/:id', (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.sendStatus(200);
  });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));