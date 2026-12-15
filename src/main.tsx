import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { installTracking, loadAnalyticsScript } from './lib/analytics.ts';
// Self-hosted fonts (no Google Fonts requests: the site must load inside China).
// Cairo for Arabic, Poppins for Latin; each file carries font-display: swap.
import '@fontsource/cairo/arabic-400.css';
import '@fontsource/cairo/arabic-600.css';
import '@fontsource/cairo/arabic-700.css';
import '@fontsource/cairo/arabic-800.css';
import '@fontsource/cairo/arabic-900.css';
import '@fontsource/cairo/latin-400.css';
import '@fontsource/cairo/latin-600.css';
import '@fontsource/cairo/latin-700.css';
import '@fontsource/cairo/latin-800.css';
import '@fontsource/cairo/latin-900.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './index.css';

const container = document.getElementById('root')!;
const hasSsrMarkup =
  container.innerHTML.trim().length > 0 &&
  !container.innerHTML.includes('<!--ssr-outlet-->');

if (hasSsrMarkup) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}

installTracking();
loadAnalyticsScript();
