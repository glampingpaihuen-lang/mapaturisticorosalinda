import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/anton';
import '@fontsource/yellowtail';
import '@fontsource-variable/figtree';
import App from './App.jsx';
import './styles.css';
import './bienvenida.css'; // animaciones de la pantalla de bienvenida

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
