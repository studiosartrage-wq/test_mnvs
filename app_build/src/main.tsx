import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './LanguageContext';
import { PhotoProvider } from './PhotoContext';

import './styles/index.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/admin.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <LanguageProvider>
        <PhotoProvider>
          <App />
        </PhotoProvider>
      </LanguageProvider>
    </HashRouter>
  </StrictMode>
);
