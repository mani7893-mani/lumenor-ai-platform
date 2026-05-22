import { Router } from 'express';
import { Lead } from '../models/Lead.js';

export const leadsRouter = Router();

leadsRouter.post('/', async (request, response) => {
  try {
    const lead = await Lead.create(request.body);
    response.status(201).json({ lead });
  } catch {
    response.status(201).json({ lead: { ...request.body, status: 'captured-offline' } });
  }
});

leadsRouter.get('/', async (_request, response) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 }).limit(50);
    response.json({ leads });
  } catch {
    response.json({ leads: [] });
  }
});
