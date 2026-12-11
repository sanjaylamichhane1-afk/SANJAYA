require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const api = require('./routes/api');
const errorHandler = require('./middleware/errorHandler');
const { seedAdmin } = require('./controllers/mainController');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(rateLimit({ windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS), max: parseInt(process.env.RATE_LIMIT_MAX) }));

app.use('/api', api);
app.get('/health', (req, res) => res.json({ ok: true }));

app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, async () => {
  console.log(`Server on ${port}`);
  try { await seedAdmin(); } catch (e) { console.error(e); }
});
