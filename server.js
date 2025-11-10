const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (_req, res) => {
  res.type('html').send(`
    <!doctype html>
    <html><head><meta charset="utf-8"><title>Security Scan Demo</title>
    <meta name="viewport" content="width=device-width, initial-scale=1"></head>
    <body style="font-family:system-ui;margin:2rem">
      <h1>👋 Minimal Express Server</h1>
      <p>If you can see this, the container and ZAP target are working.</p>
    </body></html>
  `);
});

app.listen(port, () => console.log(`Listening on ${port}`));
