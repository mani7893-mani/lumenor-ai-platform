import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, IndianRupee, LineChart, Users, Zap } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Navbar from '../components/Navbar.jsx';
import { getDashboard } from '../api.js';
import { leadData, savingsData } from '../data.js';

const colors = ['#fe9a00', '#0056e6', '#6366f1', '#1d1d1f'];

export default function Dashboard() {
  const [data, setData] = useState({ savings: savingsData, leads: leadData });

  useEffect(() => {
    getDashboard().then(setData).catch(() => { });
  }, []);

  return (
    <div className="lumenor-app dash-page">
      <Navbar />
      <main className="dash-main">
        <div className="dash-hero">
          <div>
            <p className="section-tag">Smart Dashboard</p>
            <h1>Customer and admin analytics for the Lumenor ecosystem.</h1>
            <p>Energy savings, installation progress, lead intelligence, revenue signals, and AI recommendation quality in the same clean product language.</p>
          </div>
          <Link to="/" className="btn-s">
            <Home size={16} />
            Website
          </Link>
        </div>
        <div className="dash-stats">
          <Stat icon={IndianRupee} label="Tracked savings" value="INR 12.8L" />
          <Stat icon={Users} label="Active leads" value="486" />
          <Stat icon={Zap} label="Installations" value="74%" />
          <Stat icon={LineChart} label="AI ROI accuracy" value="91%" />
        </div>
        <div className="dash-grid">
          <ChartCard title="Energy savings analytics" wide>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={data.savings}>
                <defs>
                  <linearGradient id="savings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fe9a00" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#fe9a00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,.08)" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="savings" stroke="#fe9a00" fill="url(#savings)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Lead mix">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={data.leads} dataKey="value" nameKey="name" innerRadius={68} outerRadius={108} paddingAngle={4}>
                  {data.leads.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Generation tracking">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data.savings}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,.08)" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="generation" fill="#0056e6" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <section className="dash-card">
            <h2>AI insights</h2>
            {[
              'Commercial rooftop leads convert faster when the ROI estimate is shown before EPC handoff.',
              'SolarX residential recommendations are clustering around 4-6 kW systems this month.',
              'FixX installation updates under 4 hours improve customer confidence scores.'
            ].map((insight) => (
              <p key={insight}>{insight}</p>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <article className="dash-stat">
      <span>
        <Icon size={20} />
      </span>
      <small>{label}</small>
      <strong>{value}</strong>
    </article>
  );
}

function ChartCard({ title, children, wide = false }) {
  return (
    <section className={`dash-card ${wide ? 'wide' : ''}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
