import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import RouterDemo from './components/RouterDemo.jsx';
import './index.css';

const path = window.location.pathname;
const standalone = path === '/router' || path.startsWith('/router/');
createRoot(document.getElementById('root')).render(
  <StrictMode>{standalone ? <main><a href="/">Back to workshop</a><h1>BrowserRouter demo</h1><RouterDemo standalone /></main> : <App />}</StrictMode>
);
