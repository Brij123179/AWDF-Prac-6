import React, { useState } from 'react';
import Navbar from './components/Navbar';
import TasksPage from './pages/TasksPage';
import AboutPage from './pages/AboutPage';
import Footer from './components/Footer';
import NotificationToast from './components/NotificationToast';

function App() {
  const [activeTab, setActiveTab] = useState('tasks');
  const [apiStatus, setApiStatus] = useState({ online: false });
  const [toasts, setToasts] = useState([]);

  // Helper to add toast notifications
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} apiStatus={apiStatus} />
      
      <main className="main-content">
        {activeTab === 'tasks' ? (
          <TasksPage addToast={addToast} setApiStatus={setApiStatus} />
        ) : (
          <AboutPage />
        )}
      </main>

      <NotificationToast toasts={toasts} onDismiss={removeToast} />
      <Footer />
    </div>
  );
}

export default App;
