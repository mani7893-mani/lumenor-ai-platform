import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { chatRouter } from './routes/chat.js';
import { recommendationRouter } from './routes/recommendations.js';
import { dashboardRouter } from './routes/dashboard.js';
import { leadsRouter } from './routes/leads.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'lumenor-ai-server' });
});

app.use('/api/chat', chatRouter);
app.use('/api/recommendations', recommendationRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/leads', leadsRouter);

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('MongoDB connected');
    } catch (error) {
      console.warn('MongoDB unavailable, continuing with in-memory responses:', error.message);
    }
  }

  app.listen(port, () => {
    console.log(`Lumenor AI server running on port ${port}`);
  });
}

start();
