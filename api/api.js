// Simple Express API to interact with OpenSearch
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const OPENSEARCH_URL = process.env.OPENSEARCH_URL || 'http://localhost:9200';
const INDEX_NAME = process.env.INDEX_NAME || 'courses';

const app = express();
app.use(bodyParser.json());

app.get('/health', async (req, res) => {
  try {
    const r = await axios.get(`${OPENSEARCH_URL}`);
    res.json({ ok: true, cluster: r.data.cluster_name || r.data.name || r.data });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/index', async (req, res) => {
  try {
    const doc = req.body;
    if (!doc || !doc.id) return res.status(400).json({ error: 'Document must include an id field' });
    const r = await axios.post(`${OPENSEARCH_URL}/${INDEX_NAME}/_doc/${encodeURIComponent(doc.id)}`, doc);
    res.json(r.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/search', async (req, res) => {
  try {
    const { query, size } = req.body;
    const body = {
      query: {
        multi_match: {
          query: query || '',
          fields: ['title^3', 'tags^2', 'content']
        }
      },
      size: size || 10
    };
    const r = await axios.post(`${OPENSEARCH_URL}/${INDEX_NAME}/_search`, body);
    res.json(r.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('API server running on port', PORT));
