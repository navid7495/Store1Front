import { useEffect } from 'react';
import { AppRouter } from './router';
import { initializeStores } from './stores';
import './index.css';

function App() {
  useEffect(() => {
    // Initialize all stores
    initializeStores();
  }, []);

  return <AppRouter />;
}

export default App;
