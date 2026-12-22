import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'material-symbols/sharp.css';
import '@swk/design-system/scss/index.scss';
import '@swk/components/styles.scss';
import './styles/docs.scss';
import './styles/home.scss';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
