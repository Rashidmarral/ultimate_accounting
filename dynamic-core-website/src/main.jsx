import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ContentProvider } from './content-context.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <ContentProvider>
    <App />
  </ContentProvider>
);
