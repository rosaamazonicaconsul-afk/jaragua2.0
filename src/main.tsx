import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// O TypeScript às vezes reclama se o 'root' não for encontrado.
// Verificamos se o elemento existe antes de tentar renderizar.
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error("Não foi possível encontrar o elemento root. Verifique seu arquivo index.html.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)