const express = require('express');
const Database = require('better-sqlite3');
const crypto = require('crypto');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Database: creates database.db automatically
const db = new Database('database.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    salt TEXT NOT NULL
  )
`);

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

const sessions = {}; // login tokens, kept in memory

app.get('/', (req, res) => {
  res.send('Word List app is running');
});

// REGISTER
app.post('/api/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  const exists = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (exists) {
    return res.status(409).json({ error: 'Username already taken' });
  }
  const salt = crypto.randomBytes(16).toString('hex');
  db.prepare('INSERT INTO users (username, password_hash, salt) VALUES (?, ?, ?)')
    .run(username, hashPassword(password, salt), salt);
  res.status(201).json({ message: 'Registered successfully' });
});

// LOGIN
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || hashPassword(password, user.salt) !== user.password_hash) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  sessions[token] = user.id;
  res.json({ token });
});

// WORDS TABLE
db.exec(`
  CREATE TABLE IF NOT EXISTS words (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    word TEXT NOT NULL,
    meaning TEXT NOT NULL,
    example TEXT
  )
`);

// Only logged-in users can use the word routes
function requireLogin(req, res, next) {
  const token = (req.headers['authorization'] || '').replace('Bearer ', '');
  const userId = sessions[token];
  if (!userId) {
    return res.status(401).json({ error: 'Please log in first' });
  }
  req.userId = userId;
  next();
}

// LIST + SEARCH
app.get('/api/words', requireLogin, (req, res) => {
  const search = req.query.search || '';
  const rows = db.prepare(
    'SELECT * FROM words WHERE user_id = ? AND word LIKE ? ORDER BY id DESC'
  ).all(req.userId, `%${search}%`);
  res.json(rows);
});

// ADD
app.post('/api/words', requireLogin, (req, res) => {
  const { word, meaning, example } = req.body || {};
  if (!word || !meaning) {
    return res.status(400).json({ error: 'Word and meaning are required' });
  }
  const info = db.prepare(
    'INSERT INTO words (user_id, word, meaning, example) VALUES (?, ?, ?, ?)'
  ).run(req.userId, word, meaning, example || '');
  res.status(201).json({ id: info.lastInsertRowid, word, meaning, example: example || '' });
});

// EDIT
app.put('/api/words/:id', requireLogin, (req, res) => {
  const { word, meaning, example } = req.body || {};
  if (!word || !meaning) {
    return res.status(400).json({ error: 'Word and meaning are required' });
  }
  const info = db.prepare(
    'UPDATE words SET word = ?, meaning = ?, example = ? WHERE id = ? AND user_id = ?'
  ).run(word, meaning, example || '', req.params.id, req.userId);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Word not found' });
  }
  res.json({ message: 'Updated' });
});

// DELETE
app.delete('/api/words/:id', requireLogin, (req, res) => {
  const info = db.prepare('DELETE FROM words WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.userId);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Word not found' });
  }
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});