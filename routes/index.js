const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { 
    title: 'ScholarMatch - N8N Chat Integration',
    n8nWebhook: process.env.N8N_WEBHOOK_URL 
  });
});

module.exports = router;
