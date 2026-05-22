import { Router } from 'express';
import { getSolarAssistantAnswer } from '../services/openai.js';

export const chatRouter = Router();

chatRouter.post('/', async (request, response) => {
  const { message } = request.body;
  if (!message) return response.status(400).json({ error: 'message is required' });

  try {
    const aiAnswer = await getSolarAssistantAnswer(message);
    response.json({ answer: aiAnswer || fallbackAnswer(message) });
  } catch (error) {
    response.json({ answer: fallbackAnswer(message), warning: error.message });
  }
});

function fallbackAnswer(message) {
  const text = String(message).toLowerCase();
  if (text.includes('save')) return 'Solar savings depend on tariff, roof area, system size, and usage pattern. Share your monthly bill and roof size to get a more accurate recommendation.';
  if (text.includes('installation')) return 'Installation typically includes site survey, design, proposal approval, procurement, mounting, wiring, inspection, and commissioning.';
  if (text.includes('plan')) return 'The best solar plan starts with your monthly bill, roof size, location, and budget. Lumenor can recommend a package and match a verified EPC.';
  return 'Lumenor AI can help with solar package selection, EPC workflows, installer matching, installation tracking, and business analytics.';
}
