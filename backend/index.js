const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

const notesFile = path.join(__dirname, 'notes.json');

if (!fs.existsSync(notesFile)) {
  fs.writeFileSync(notesFile, JSON.stringify([]));
}

const readNotes = () => {
  try {
    return JSON.parse(fs.readFileSync(notesFile, 'utf8'));
  } catch (e) {
    return [];
  }
};

const writeNotes = (notes) => {
  fs.writeFileSync(notesFile, JSON.stringify(notes, null, 2));
};

// GET all notes
app.get('/api/notes', (req, res) => {
  res.json(readNotes());
});

// POST new note
app.post('/api/notes', (req, res) => {
  const notes = readNotes();
  const newNote = {
    id: Date.now(),
    title: req.body.title?.trim() || 'Untitled Note',
    content: req.body.content?.trim() || '',
    createdAt: new Date().toISOString()
  };
  notes.unshift(newNote);
  writeNotes(notes);
  res.status(201).json(newNote);
});

// DELETE note
app.delete('/api/notes/:id', (req, res) => {
  let notes = readNotes();
  const id = parseInt(req.params.id);
  notes = notes.filter(note => note.id !== id);
  writeNotes(notes);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});