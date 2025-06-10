import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Router from './components/Router';
import ErrorBoundary from '../../src/components/ErrorBoundary';

function AppContent() {
  const { currentPage } = useApp();
  return (
    <>
      <Header />
      <Router currentPage={currentPage} />
      <Footer />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <ErrorBoundary>
        <div className="min-h-screen bg-slate-900">
          <AppContent />
        </div>
      </ErrorBoundary>
    </AppProvider>
  );
}

export default App;
