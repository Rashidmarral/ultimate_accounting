import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ContentProvider } from './content-context.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <ContentProvider>
      <App />
    </ContentProvider>
  </ErrorBoundary>
);
