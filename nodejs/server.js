const express = require('express');
const JokeGenerator = require('./joke-generator');

const app = express();
const PORT = process.env.PORT || 3000;
const generator = new JokeGenerator();

// Middleware
app.use(express.json());

// Routes
app.get('/api/joke', async (req, res) => {
  try {
    const joke = await generator.getRandomJoke();
    res.json(joke);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/jokes/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 5;
    const jokes = await generator.getJokesByCount(Math.min(count, 50)); // Max 50
    res.json({ jokes, count: jokes.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Joke Generator API is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    available_endpoints: [
      'GET /api/joke - Get a random joke',
      'GET /api/jokes/:count - Get multiple random jokes',
      'GET /health - Health check'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🎭 Joke Generator API running on http://localhost:${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET /api/joke`);
  console.log(`  GET /api/jokes/:count`);
  console.log(`  GET /health`);
});
