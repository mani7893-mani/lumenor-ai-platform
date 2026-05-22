import React from 'react'
import { useMemo, useState } from 'react';
import { Calculator, IndianRupee, MapPin, Ruler, WalletCards } from 'lucide-react';
import { getRecommendation } from '../api.js';

const defaultResult = {
  packageName: 'SolarX AI Rooftop 5 kW',
  systemSizeKw: 5,
  estimatedSavings: 11400,
  roiYears: 4.3,
  installer: 'Verified EPC Partner - Hyderabad Central',
  confidence: 92,
  insight: 'Your bill and roof size indicate a high-return residential rooftop system with strong daytime offset.'
};

export default function RecommendationForm() {
  const [form, setForm] = useState({ bill: 9500, location: 'Hyderabad', roofSize: 650, budget: 350000 });
  const [result, setResult] = useState(defaultResult);
  const [loading, setLoading] = useState(false);
  const monthlyOffset = useMemo(() => Math.min(92, Math.round((result.estimatedSavings / Number(form.bill || 1)) * 100)), [form.bill, result.estimatedSavings]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await getRecommendation({
        bill: Number(form.bill),
        location: form.location,
        roofSize: Number(form.roofSize),
        budget: Number(form.budget)
      });
      setResult(data.recommendation);
    } catch {
      const size = Math.max(2, Math.min(25, Math.round(Number(form.roofSize) / 120)));
      setResult({
        packageName: `SolarX AI Rooftop ${size} kW`,
        systemSizeKw: size,
        estimatedSavings: Math.round(size * 2100),
        roiYears: Number((Number(form.budget) / Math.max(1, size * 2100 * 12)).toFixed(1)),
        installer: `Verified EPC Partner - ${form.location}`,
        confidence: 88,
        insight: 'Local AI fallback generated this estimate. Connect the backend for live OpenAI-enhanced recommendations.'
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ai-recommendation" className="lum-section ai-reco">
      <div className="ai-copy">
        <p className="section-tag">AI Layer</p>
        <h3 className="text-4xl font-bold">
          Solar recommendations that feel native to SolarX.
        </h3>
        <p>
          The AI recommendation system extends the existing customer journey: enter a bill, roof size, budget, and location to receive a practical package, savings estimate, ROI, and EPC match.
        </p>
      </div>
      <div className="reco-shell">
        <form onSubmit={submit} className="reco-form">
          <Input icon={IndianRupee} label="Monthly electricity bill" name="bill" type="number" value={form.bill} onChange={updateField} />
          <Input icon={MapPin} label="Location" name="location" value={form.location} onChange={updateField} />
          <Input icon={Ruler} label="Roof size sq.ft." name="roofSize" type="number" value={form.roofSize} onChange={updateField} />
          <Input icon={WalletCards} label="Budget" name="budget" type="number" value={form.budget} onChange={updateField} />
          <button className="btn-p reco-btn">
            <Calculator size={17} />
            {loading ? 'Analyzing inputs...' : 'Generate AI recommendation'}
          </button>
        </form>
        <article className="reco-card">
          <span className="prod-badge sx-b">{result.confidence}% AI confidence</span>
          <h3>{result.packageName}</h3>
          <div className="reco-metrics">
            <Metric label="System size" value={`${result.systemSizeKw} kW`} />
            <Metric label="Monthly savings" value={`INR ${result.estimatedSavings.toLocaleString('en-IN')}`} />
            <Metric label="ROI prediction" value={`${result.roiYears} yrs`} />
            <Metric label="Bill offset" value={`${monthlyOffset}%`} />
          </div>
          <div className="offset-bar">
            <span style={{ width: `${monthlyOffset}%` }} />
          </div>
          <p>{result.insight}</p>
          <strong>{result.installer}</strong>
        </article>
      </div>
    </section>
  );
}

function Input({ icon: Icon, label, ...props }) {
  return (
    <label>
      <span>
        <Icon size={16} />
        {label}
      </span>
      <input {...props} />
    </label>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}
