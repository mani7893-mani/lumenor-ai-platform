import React from 'react'
import { BadgeCheck, ChartColumn, ClipboardList, MessageCircle, ShieldCheck, Smartphone } from 'lucide-react';

const products = [
  {
    id: 'solarx',
    eyebrow: 'For Homeowners',
    name: 'SolarX',
    title: 'Find. Connect. Go Solar.',
    body: 'Discover verified EPCs, compare services, get quotes, and track your entire solar project from your phone.',
    color: 'sx',
    points: [
      ['Only verified EPCs', 'Every EPC is checked. No random contractors.'],
      ['Compare quotes, not confusion', 'Request, compare, negotiate - all in one place.'],
      ['Real-time project tracking', 'Know exactly where your installation stands.']
    ]
  },
  {
    id: 'flowx',
    eyebrow: 'For EPC Companies',
    name: 'FlowX',
    title: 'Run Your EPC. Run It Right.',
    body: 'FlowX puts EPC teams back in control from one place: leads, projects, teams, handoffs, and profitability.',
    color: 'fx',
    points: [
      ['See every project, in real-time', 'Every lead, site, and team member - visible.'],
      ['Lead to commissioning, no chaos', 'One pipeline from first inquiry to handover.'],
      ["Know what's profitable, right now", 'Dashboards that show what needs attention.']
    ]
  },
  {
    id: 'fixx',
    eyebrow: 'For Solar Installers',
    name: 'FixX',
    title: 'Every Job. Tracked. Done Right.',
    body: 'FixX gives field installers jobs, site details, instructions, communication, and a verified work record.',
    color: 'xx',
    points: [
      ['Know exactly what to do', 'Jobs, site details, instructions - all in one place.'],
      ['Talk to your EPC clearly', 'No missed calls. No confusion. Just clarity.'],
      ['Verified work record', 'Every job builds proof that EPCs can see.']
    ]
  }
];

export default function Services() {
  return (
    <>
      <section id="ecosystem" className="lum-section ecosystem">
        <div className="eco-head reveal">
          <p className="section-tag">The Ecosystem</p>
          <h2>
            Three products.
            <br />
            One solar revolution.
          </h2>
          <p>
            Every product is purpose-built for a specific role in the solar value chain - and connected by design.
          </p>
        </div>
        <div className="eco-grid">
          {products.map((product) => (
            <article key={product.name} className={`eco-card ${product.color}`}>
              <div className="eco-icon">
                {product.color === 'sx' && <Smartphone />}
                {product.color === 'fx' && <ChartColumn />}
                {product.color === 'xx' && <ClipboardList />}
              </div>
              <h3>{product.name}</h3>
              <p>{product.body}</p>
              <a href={`#${product.id}`}>Explore {product.name} -&gt;</a>
            </article>
          ))}
        </div>
        <div className="eco-connector-label">Connected by design - Powered by Lumenor</div>
      </section>

      {products.map((product, index) => (
        <section key={product.id} id={product.id} className={`prod-section ${product.color}-sec`}>
          <div className={`prod-inner ${index % 2 ? 'rev' : ''}`}>
            <div className="prod-content">
              <span className={`prod-badge ${product.color}-b`}>{product.eyebrow}</span>
              <h2>{product.title}</h2>
              <p>{product.body}</p>
              <div className="prod-list">
                {product.points.map(([title, body]) => (
                  <div className="prod-point" key={title}>
                    <BadgeCheck size={20} />
                    <div>
                      <h4>{title}</h4>
                      <p>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#early-access" className="prod-link">
                Get Early Access -&gt;
              </a>
            </div>
            <ProductVisual product={product} />
          </div>
        </section>
      ))}

      <section className="lum-section flywheel">
        <p className="section-tag">The Flywheel</p>
        <h2>How the Ecosystem Works</h2>
        <p className="section-copy">
          Each product feeds the next - creating a self-reinforcing cycle that grows the entire solar industry.
        </p>
        <div className="flywheel-grid">
          {[
            ['Customers Discover', 'SolarX brings customers in. They find verified EPCs, request quotes, and track progress.'],
            ['EPCs Execute', 'FlowX powers EPC operations with every lead, milestone, and handoff in one place.'],
            ['Installers Deliver', 'FixX empowers field teams with job tracking and instant communication.']
          ].map(([title, body]) => (
            <article key={title}>
              <ShieldCheck size={22} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ProductVisual({ product }) {
  return (
    <div className="prod-visual" aria-hidden="true">
      <div className="phone-shell">
        <div className="phone-top">
          <strong>{product.name}</strong>
          <span />
        </div>
        <div className="phone-card">
          <span className={`status ${product.color}-b`}>{product.eyebrow}</span>
          <h4>{product.title}</h4>
          <p>{product.points[0][1]}</p>
        </div>
        <div className="phone-list">
          {product.points.map(([title], index) => (
            <div key={title}>
              <MessageCircle size={16} />
              <span>{title}</span>
              <i style={{ width: `${88 - index * 18}%` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
