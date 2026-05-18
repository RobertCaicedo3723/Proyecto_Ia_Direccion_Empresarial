const fetch = require('node-fetch');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, {
      error: { message: 'Method not allowed. Use POST.' }
    });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.DEEPSEK_KEY;
  if (!apiKey) {
    return json(500, {
      error: {
        message: 'DeepSeek API key is not configured. Add DEEPSEEK_API_KEY in Netlify environment variables.'
      }
    });
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_err) {
    return json(400, {
      error: { message: 'Invalid JSON body.' }
    });
  }

  const { messages, model, max_tokens } = body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return json(400, {
      error: { message: 'The "messages" field is required and must be a non-empty array.' }
    });
  }

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model || 'deepseek-chat',
        max_tokens: max_tokens || 700,
        messages
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return json(response.status, { error: data.error || data });
    }

    return json(200, data);
  } catch (err) {
    return json(500, {
      error: { message: 'Internal proxy error', details: err.message }
    });
  }
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  };
}
