# Lumenor AI Solar Ecosystem

The original Lumenor website frontend recreated with AI-powered enterprise features integrated into the same product language.

This project follows the live Lumenor visual structure: fixed translucent navbar, centered launch hero, SolarX/FlowX/FixX ecosystem sections, flywheel story, early access flow, DM Sans/General Sans typography, white enterprise SaaS surfaces, and orange solar accents.

## What is included

- Original-style Lumenor landing page structure recreated in React and Tailwind/CSS
- Customer reviews and testimonials carousel with ratings, profile images, and verified badges
- Floating AI chatbot assistant with typing animation, quick prompts, backend API, and OpenAI-ready integration
- AI recommendation system for bill, location, roof size, and budget inputs
- Smart dashboard page for customer savings, installation tracking, lead analytics, revenue-style KPIs, and AI insights
- React Router navigation, reusable components, Tailwind styling, responsive UI, hover states, and smooth animations
- Node.js and Express backend APIs for chat, recommendations, leads, and dashboard data
- MongoDB lead model with graceful offline fallback

## Folder structure

```txt
client/
  src/
    components/
    pages/
    api.js
    data.js
    main.jsx
    styles.css
  package.json
  tailwind.config.js
server/
  src/
    models/
    routes/
    services/
    index.js
  package.json
  .env.example
README.md
```

## Run locally

Install and start the backend:

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Install and start the frontend:

```bash
cd client
npm install
npm run dev
```

The frontend defaults to `http://localhost:5173` and the API defaults to `http://localhost:5000/api`.

## Environment

Set these values in `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/lumenor-ai
OPENAI_API_KEY=your_openai_key
```

If `OPENAI_API_KEY` is empty, the chatbot still works with built-in solar support responses. If MongoDB is unavailable, lead capture returns an offline-safe response.
