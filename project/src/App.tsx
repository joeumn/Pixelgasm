import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Router from './components/Router';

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
      <div className="min-h-screen bg-slate-900">
        <AppContent />
      </div>
    </AppProvider>
  );
}

export default App;
