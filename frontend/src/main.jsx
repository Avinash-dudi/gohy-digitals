import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// 1. Import Bootstrap 5 CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// 2. Import Bootstrap Icons
import 'bootstrap-icons/font/bootstrap-icons.css';
// 3. Import Bootstrap JavaScript (for navbar toggle, dropdowns, modal support)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// 4. Import custom theme styles
import './index.css';
import './App.css';

// 5. Root Component
import App from './App.jsx';

// Mount the React Application wrapped in BrowserRouter
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
