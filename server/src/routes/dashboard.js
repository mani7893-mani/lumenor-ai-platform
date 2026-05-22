import { Router } from 'express';

export const dashboardRouter = Router();

dashboardRouter.get('/', (_request, response) => {
  response.json({
    savings: [
      { month: 'Jan', savings: 14800, generation: 920 },
      { month: 'Feb', savings: 16200, generation: 1010 },
      { month: 'Mar', savings: 18800, generation: 1160 },
      { month: 'Apr', savings: 21100, generation: 1290 },
      { month: 'May', savings: 22600, generation: 1380 },
      { month: 'Jun', savings: 24100, generation: 1475 }
    ],
    leads: [
      { name: 'Residential', value: 46 },
      { name: 'Commercial', value: 31 },
      { name: 'Industrial', value: 18 },
      { name: 'Installer', value: 12 }
    ],
    revenue: [
      { month: 'Jan', value: 240000 },
      { month: 'Feb', value: 310000 },
      { month: 'Mar', value: 420000 },
      { month: 'Apr', value: 510000 }
    ]
  });
});
