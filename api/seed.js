// Seed script: creates index mapping and adds a sample document
require('dotenv').config();
const axios = require('axios');

const OPENSEARCH_URL = process.env.OPENSEARCH_URL || 'http://localhost:9200';
const INDEX_NAME = process.env.INDEX_NAME || 'courses';

async function run() {
  try {
    // Create index with mapping
    await axios.put(`${OPENSEARCH_URL}/${INDEX_NAME}`, {
      mappings: {
        properties: {
          title: { type: 'text' },
          author: { type: 'keyword' },
          tags: { type: 'keyword' },
          content: { type: 'text' },
          created_at: { type: 'date' }
        }
      }
    });
    console.log('Index created:', INDEX_NAME);
  } catch (err) {
    if (err.response && err.response.status === 400) {
      console.log('Index may already exist:', INDEX_NAME);
    } else {
      console.error('Error creating index:', err.message);
    }
  }

  try {
    const doc = {
      id: 'course-001',
      title: 'Intro to Responsible AI',
      author: 'Myissues Training',
      tags: ['AI', 'Ethics', 'Course'],
      content: 'This course explores the foundations of responsible AI, including bias, transparency, and safety.',
      created_at: new Date()
    };
    await axios.post(`${OPENSEARCH_URL}/${INDEX_NAME}/_doc/${encodeURIComponent(doc.id)}`, doc);
    console.log('Sample document indexed');
  } catch (err) {
    console.error('Error indexing sample doc:', err.message);
  }
}

run();
