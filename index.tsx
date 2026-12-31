import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { loadView } from './App';
import { viewFromPath } from './data/routes';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// The static hero in index.html stays on screen until the first view's code is here.
loadView(viewFromPath(window.location.pathname)).then(() => {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
