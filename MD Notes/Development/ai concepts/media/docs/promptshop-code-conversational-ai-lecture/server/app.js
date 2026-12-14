import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import api from './routes/api.js';
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use('/api', api);
app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found.' }));
app.use(express.static(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../client/dist')));
app.use((req, res) => res.status(404).json({ message: 'Page not found.' }));
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ message: status >= 500 ? 'Something went wrong. Please try again.' : error.message });
});
export default app;
