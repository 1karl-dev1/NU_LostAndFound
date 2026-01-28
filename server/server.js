import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import itemsRouter from './routes/items.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

console.log('[1] Initializing Express app');

// Middleware
app.use(cors());
app.use(express.json());

console.log('[2] Middleware initialized');

// Routes
app.use('/api', itemsRouter);

console.log('[3] Routes initialized');

// Health check
app.get('/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

console.log('[4] Health check initialized');

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

console.log('[5] About to listen on port', PORT);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('[6] Server is running on http://localhost:' + PORT);
});

console.log('[7] Listen call completed');

process.on('uncaughtException', (err) => {
  console.error('[ERROR] Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('[ERROR] Unhandled Rejection:', err);
  process.exit(1);
});

console.log('[8] Process handlers registered');
