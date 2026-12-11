import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// Draw a fading ring wherever the screen is touched. It lives on <body>, outside
// React, so it stays visible even when the tap switches screens.
document.addEventListener(
  'pointerdown',
  (e) => {
    const dot = document.createElement('div');
    dot.className = 'tap-dot';
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    document.body.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove());
  },
  { passive: true, capture: true },
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
