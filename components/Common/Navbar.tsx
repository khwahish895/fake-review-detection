
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, UserRole } from '../../types';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const isAdmin = user.role === UserRole.ADMIN;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to={isAdmin ? "/admin" : "/dashboard"} className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-slate-900 hidden sm:block">TrustScan AI</span>
            </Link>

            <div className="hidden md:flex items-center space-x-4">
              {isAdmin ? (
                <>
                  <Link to="/admin" className={`px-3 py-2 rounded-md text-sm font-medium ${location.pathname === '/admin' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600'}`}>
                    Overview
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium ${location.pathname === '/dashboard' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600'}`}>
                    My Reviews
                  </Link>
                  <Link to="/submit" className={`px-3 py-2 rounded-md text-sm font-medium ${location.pathname === '/submit' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600'}`}>
                    Analyze New
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">{user.role}</span>
              <span className="text-sm font-medium text-slate-700">{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
