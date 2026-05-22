import { Router } from 'express';

export const recommendationRouter = Router();

recommendationRouter.post('/', (request, response) => {
  const { bill = 0, location = 'your city', roofSize = 0, budget = 0 } = request.body;
  const systemSizeKw = Math.max(2, Math.min(30, Math.round(Number(roofSize) / 120 || Number(bill) / 1800 || 3)));
  const estimatedSavings = Math.round(systemSizeKw * 2050);
  const annualSavings = estimatedSavings * 12;
  const roiYears = Number((Number(budget || systemSizeKw * 65000) / Math.max(annualSavings, 1)).toFixed(1));
  const packageName = systemSizeKw >= 12 ? `Lumenor Commercial Solar ${systemSizeKw} kW` : `Lumenor Smart Rooftop ${systemSizeKw} kW`;

  response.json({
    recommendation: {
      packageName,
      systemSizeKw,
      estimatedSavings,
      roiYears,
      installer: `Verified EPC Partner - ${location}`,
      confidence: systemSizeKw > 4 ? 93 : 86,
      insight: buildInsight({ bill, roofSize, budget, systemSizeKw })
    }
  });
});

function buildInsight({ bill, roofSize, budget, systemSizeKw }) {
  if (systemSizeKw >= 12) return 'Your inputs indicate a strong commercial rooftop opportunity with meaningful monthly offset and a larger EPC workflow requirement.';
  if (Number(bill) > 8000 && Number(roofSize) > 500) return 'Your bill and roof size indicate a high-return residential rooftop system with strong daytime offset.';
  if (Number(budget) < systemSizeKw * 55000) return 'The system is feasible, but financing or phased installation may improve cash flow.';
  return 'This recommendation balances your roof area, monthly bill, and budget for a practical solar adoption path.';
}
