import express from 'express';
import pool from '../db/connection.js';

const router = express.Router();

// GET all items
router.get('/items', async (req, res) => {
  try {
    console.log('Fetching items...');
    const result = await pool.query('SELECT * FROM items ORDER BY created_at DESC');
    console.log(`Successfully fetched ${result.rows.length} items`);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching items:', err.message);
    res.status(500).json({ error: 'Failed to fetch items', details: err.message });
  }
});

// GET single item
router.get('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM items WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch item' });
  }
});

// CREATE new item
router.post('/items', async (req, res) => {
  try {
    const { name, description, date, status } = req.body;
    
    if (!name || !date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      'INSERT INTO items (name, description, date, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, description, date, status]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// UPDATE item
router.put('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, date, status } = req.body;
    
    const result = await pool.query(
      'UPDATE items SET name = $1, description = $2, date = $3, status = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *',
      [name, description, date, status, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// DELETE item
router.delete('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM items WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json({ message: 'Item deleted successfully', item: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

export default router;
