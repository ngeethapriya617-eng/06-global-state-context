import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// 1. Import the Context Provider
import { ThemeProvider } from './context/ThemeContext.jsx'; 

// 2. Use the correct React 18 render method
ReactDOM.createRoot(document.getElementById('root')).render(
  // 3. Wrap the app with the Provider
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);