import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { SpeedInsights } from "@vercel/speed-insights/react"
import { Analytics } from "@vercel/analytics/react"
import ReactGA from "react-ga4"
import './index.css'
import App from './App.tsx'

// تفعيل جوجل اناليتكس (GA4)
ReactGA.initialize("G-45MM1KBFK6");

// إرسال إشارة فتح الصفحة فوراً
ReactGA.send("pageview");

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
    <SpeedInsights />
    <Analytics />
  </BrowserRouter>,
)