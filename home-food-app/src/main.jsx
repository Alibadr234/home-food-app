import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Toaster 
      position="top-center"
      reverseOrder={false}
      toastOptions={{
        duration: 2000,
        style: {
          fontFamily: 'Cairo',
          direction: 'rtl',
          padding: '12px 20px',
          borderRadius: '50px',
          fontSize: '14px',
          fontWeight: '600',
        },
        success: {
          style: {
            background: '#10b981',
            color: 'white',
          },
          icon: '✅',
        },
        error: {
          style: {
            background: '#ef4444',
            color: 'white',
          },
          icon: '❌',
        },
      }}
    />
    <App />
  </React.StrictMode>
);