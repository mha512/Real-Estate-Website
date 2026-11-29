import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDB, getDbStatus } from './config/db.js';
import { ensureSeeded } from './controllers/propertyController.js';
import propertyRoutes from './routes/propertyRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || '*',
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: getDbStatus() ? 'mongodb' : 'demo',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/properties', propertyRoutes);
app.use('/api/inquiries', inquiryRoutes);

app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Serve built React frontend if client/dist exists
const clientDistPath = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send(
      'Property. API is running. Open http://localhost:5173 for the React frontend, or run "npm run build" in client/.'
    );
  });
}

// Connect to database and seed data (runs only once)
let ready;
export const init = () => {
  if (!ready) {
    ready = (async () => {
      await connectDB();
      await ensureSeeded();
    })().catch((error) => {
      ready = undefined;
      throw error;
    });
  }
  return ready;
};

// Start a normal server everywhere except Vercel
if (!process.env.VERCEL) {
  init().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  });
}

export default app;