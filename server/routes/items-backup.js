import express from 'express';

const router = express.Router();

// Simple test route
router.get('/items', (req, res) => {
  try {
    console.log('[API] GET /items called');
    res.json([
      { id: 1, name: 'Test Item', description: 'Test', date: '2025-07-09', status: 'Lost' }
    ]);
  } catch (err) {
    console.error('[API] Error in GET /items:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST - Create new item
router.post('/items', (req, res) => {
  try {
    console.log('[API] POST /items called');
    res.status(201).json({ id: 999, message: 'Item created' });
  } catch (err) {
    console.error('[API] Error in POST /items:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
