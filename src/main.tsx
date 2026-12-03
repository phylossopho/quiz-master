import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { Providers } from './app/providers';
import './index.css';
import './styles/themes.css';
import './styles/base.css';
import './styles/general.css';
import './styles/ui.css';
import './styles/modern.css';
import './styles/battle.css';
import './styles/accessibility.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>
);