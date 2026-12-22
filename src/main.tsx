import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/styles/global.css';
import App from './App.tsx'
import TrainingProvider from './context/TrainingProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TrainingProvider>
        <App />
      </TrainingProvider>
    </BrowserRouter>
  </StrictMode>,
)
