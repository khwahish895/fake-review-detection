
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { User, UserRole, Review, AppState } from './types';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import UserDashboard from './components/User/UserDashboard';
import AdminDashboard from './components/Admin/AdminDashboard';
import ReviewSubmit from './components/User/ReviewSubmit';
import Navbar from './components/Common/Navbar';
import AIAssistant from './components/Chatbot/AIAssistant';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(() => {
    const saved = localStorage.getItem('trustscan_state');
    return saved ? JSON.parse(saved) : {
      currentUser: null,
      users: [
        { id: 'admin-1', name: 'System Admin', email: 'admin@trustscan.ai', role: UserRole.ADMIN, createdAt: new Date().toISOString() }
      ],
      reviews: []
    };
  });

  useEffect(() => {
    localStorage.setItem('trustscan_state', JSON.stringify(appState));
  }, [appState]);

  const handleLogin = (user: User) => {
    setAppState(prev => ({ ...prev, currentUser: user }));
  };

  const handleLogout = () => {
    setAppState(prev => ({ ...prev, currentUser: null }));
  };

  const addReview = (review: Review) => {
    setAppState(prev => ({ ...prev, reviews: [review, ...prev.reviews] }));
  };

  const updateReviewStatus = (reviewId: string, status: Review['status']) => {
    setAppState(prev => ({
      ...prev,
      reviews: prev.reviews.map(r => r.id === reviewId ? { ...r, status } : r)
    }));
  };

  const deleteReview = (id: string) => {
    setAppState(prev => ({ ...prev, reviews: prev.reviews.filter(r => r.id !== id) }));
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        {appState.currentUser && (
          <Navbar 
            user={appState.currentUser} 
            onLogout={handleLogout} 
          />
        )}
        
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/login" element={
              appState.currentUser ? 
              <Navigate to={appState.currentUser.role === UserRole.ADMIN ? "/admin" : "/dashboard"} /> : 
              <Login onLogin={handleLogin} users={appState.users} />
            } />
            <Route path="/register" element={
              <Register 
                onRegister={(u) => setAppState(prev => ({ ...prev, users: [...prev.users, u] }))} 
                onLogin={handleLogin}
              />
            } />
            
            <Route path="/dashboard" element={
              appState.currentUser?.role === UserRole.USER ? 
              <UserDashboard user={appState.currentUser} reviews={appState.reviews.filter(r => r.userId === appState.currentUser?.id)} /> : 
              <Navigate to="/login" />
            } />

            <Route path="/submit" element={
              appState.currentUser?.role === UserRole.USER ? 
              <ReviewSubmit user={appState.currentUser} onAddReview={addReview} /> : 
              <Navigate to="/login" />
            } />

            <Route path="/admin" element={
              appState.currentUser?.role === UserRole.ADMIN ? 
              <AdminDashboard 
                users={appState.users} 
                reviews={appState.reviews} 
                onUpdateStatus={updateReviewStatus}
                onDeleteReview={deleteReview}
              /> : 
              <Navigate to="/login" />
            } />

            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
        </main>

        {appState.currentUser && <AIAssistant />}

        <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
          <p>© 2024 TrustScan AI Engine. Major Final Year Project Implementation.</p>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
