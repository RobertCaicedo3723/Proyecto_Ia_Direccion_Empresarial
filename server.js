const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Static frontend.
app.use(express.static(path.join(__dirname)));

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || process.env.DEEPSEK_KEY;
const envName = process.env.DEEPSEEK_API_KEY
  ? 'DEEPSEEK_API_KEY'
  : (process.env.DEEPSEK_KEY ? 'DEEPSEK_KEY' : null);

if (!DEEPSEEK_API_KEY) {
  console.warn('DeepSeek API key missing. Add DEEPSEEK_API_KEY to your .env file.');
} else if (envName === 'DEEPSEK_KEY') {
  console.warn('DEEPSEK_KEY is still supported, but DEEPSEEK_API_KEY is the recommended variable name.');
}

app.get('/', (_req, res) => {
  res.redirect('/equilibra.html');
});

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, model, max_tokens } = req.body;

    if (!DEEPSEEK_API_KEY) {
      return res.status(500).json({
        error: {
          message: 'DeepSeek API key is not configured. Add DEEPSEEK_API_KEY=sk-... to .env.'
        }
      });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: { message: 'The "messages" field is required and must be a non-empty array.' }
      });
    }

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: model || 'deepseek-chat',
        max_tokens: max_tokens || 700,
        messages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('DeepSeek API error:', JSON.stringify(data, null, 2));
      return res.status(response.status).json({ error: data.error || data });
    }

    res.json(data);
  } catch (err) {
    console.error('Proxy error:', err.message);
    res.status(500).json({
      error: { message: 'Internal proxy error', details: err.message }
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\nBlacksay running at http://localhost:${PORT}`);
  console.log(`Open http://localhost:${PORT}/equilibra.html\n`);
});
