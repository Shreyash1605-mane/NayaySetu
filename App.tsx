
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { ChatAssistant } from './components/ChatAssistant';
import { AdvocateGrid } from './components/AdvocateGrid';
import { CaseDashboard } from './components/CaseDashboard';
import { FileCaseForm } from './components/FileCaseForm';
import { Auth } from './components/Auth';
import { UserRole, ViewState } from './types';
import { storage } from './services/storage';
import { MessageCircle } from 'lucide-react';

// Notification Toast Component
const WhatsAppNotification = ({ message, phone, onClose }: { message: string, phone: string, onClose: () => void }) => (
  <div className="fixed top-4 right-4 z-[100] max-w-md w-full animate-in slide-in-from-right">
    <div className="bg-[#dcf8c6] border-l-4 border-[#25D366] shadow-2xl rounded-lg p-4 flex items-start">
       <div className="bg-[#25D366] p-2 rounded-full mr-3 text-white">
         <MessageCircle size={20} />
       </div>
       <div className="flex-1">
         <h4 className="font-bold text-slate-800 text-sm mb-1">WhatsApp Notification Sent</h4>
         <p className="text-xs text-slate-600 mb-1">To: {phone}</p>
         <p className="text-sm text-slate-800 font-medium">"{message}"</p>
       </div>
       <button onClick={onClose} className="text-slate-500 hover:text-slate-800 ml-2">&times;</button>
    </div>
  </div>
);

function App() {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);
  const [notification, setNotification] = useState<{message: string, phone: string} | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    storage.init();
    // Check auth status on load
    const user = storage.getUserProfile();
    if (user) {
      setIsAuthenticated(true);
    }

    const handleNotification = (e: any) => {
      setNotification(e.detail);
      setTimeout(() => setNotification(null), 5000);
    };

    window.addEventListener('whatsapp-notification', handleNotification as EventListener);
    return () => window.removeEventListener('whatsapp-notification', handleNotification as EventListener);
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    // Redirect based on role - but for now just go to Dashboard for simplicity
    setView(ViewState.DASHBOARD);
  };

  const handleLogout = () => {
    storage.logout();
    setIsAuthenticated(false);
    setView(ViewState.HOME);
  };

  const navigateTo = (view: ViewState) => {
    // Protect specific routes
    if ((view === ViewState.DASHBOARD || view === ViewState.FILE_CASE) && !isAuthenticated) {
      setView(ViewState.LOGIN);
    } else {
      setView(view);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.LOGIN:
        return <Auth onAuthSuccess={handleAuthSuccess} />;
      case ViewState.HOME:
        return (
          <>
            <Hero onGetStarted={() => navigateTo(ViewState.FILE_CASE)} />
            <div className="bg-slate-50 py-12 border-t border-slate-200">
               <div className="max-w-7xl mx-auto px-4 text-center">
                 <h2 className="text-2xl font-serif font-bold text-slate-900">Access The Portal</h2>
                 <div className="flex justify-center gap-4 mt-6">
                   <button onClick={() => navigateTo(ViewState.DASHBOARD)} className="px-6 py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800">
                      {isAuthenticated ? 'Go to Dashboard' : 'Login to Panel'}
                   </button>
                   <button onClick={() => navigateTo(ViewState.ADVOCATES)} className="px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-lg font-bold hover:bg-slate-50">
                      Find Advocates
                   </button>
                 </div>
               </div>
            </div>
          </>
        );
      case ViewState.ADVOCATES:
        return <AdvocateGrid />;
      case ViewState.DASHBOARD:
        return isAuthenticated ? <CaseDashboard onLogout={handleLogout} /> : <Auth onAuthSuccess={handleAuthSuccess} />;
      case ViewState.FILE_CASE:
        return isAuthenticated ? <FileCaseForm onCaseFiled={() => setView(ViewState.DASHBOARD)} /> : <Auth onAuthSuccess={handleAuthSuccess} />;
      default:
        return <Hero onGetStarted={() => navigateTo(ViewState.FILE_CASE)} />;
    }
  };

  // If we are in Login View (fullscreen), don't show Navbar
  if (currentView === ViewState.LOGIN) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {notification && <WhatsAppNotification {...notification} onClose={() => setNotification(null)} />}
      
      <Navbar 
        currentView={currentView} 
        setView={navigateTo} 
        isAuthenticated={isAuthenticated}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      {currentView !== ViewState.DASHBOARD && <Footer />}
      <ChatAssistant />
    </div>
  );
}

export default App;
