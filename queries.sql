-- 1. Create the table
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'General',
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Insert initial records (CREATE)
INSERT INTO tasks (title, category, status) VALUES 
('Design responsive CSS grid', 'Frontend', 'Completed'),
('Write CRUD SQL queries', 'Database', 'In Progress'),
('Connect Express API to UI', 'Backend', 'Pending');

-- 3. Read all records (READ)
SELECT * FROM tasks ORDER BY created_at DESC;

-- 4. Filter records by status (READ - Filtered)
SELECT * FROM tasks WHERE status = 'Pending';

-- 5. Update a record (UPDATE)
UPDATE tasks SET status = 'Completed' WHERE id = 2;

-- 6. Delete a record (DELETE)
DELETE FROM tasks WHERE id = 3;