import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import './index.css';
import App from './App';
import { companyConfig as c } from './config/companyConfig';

document.title = c.pageTitle;
document.querySelector('meta[name="description"]')?.setAttribute('content', c.metaDescription);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
