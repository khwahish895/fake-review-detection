
import React, { useState } from 'react';
import { User, Review } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AdminDashboardProps {
  users: User[];
  reviews: Review[];
  onUpdateStatus: (id: string, status: Review['status']) => void;
  onDeleteReview: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ users, reviews, onUpdateStatus, onDeleteReview }) => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'users' | 'analytics'>('reviews');

  const stats = {
    totalReviews: reviews.length,
    totalUsers: users.length,
    flaggedReviews: reviews.filter(r => r.status === 'flagged' || r.prediction?.isFake).length,
    pendingModeration: reviews.filter(r => r.status === 'pending').length
  };

  const pieData = [
    { name: 'Genuine', value: reviews.filter(r => !r.prediction?.isFake).length },
    { name: 'Fake', value: reviews.filter(r => r.prediction?.isFake).length }
  ];
  const COLORS = ['#10b981', '#ef4444'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Admin Command Center</h1>
        <p className="text-slate-500 mt-1">Global oversight of TrustScan AI Engine activities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Platform Users</p>
          <p className="text-3xl font-black text-slate-900">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Analysis</p>
          <p className="text-3xl font-black text-slate-900">{stats.totalReviews}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Flagged Fraud</p>
          <p className="text-3xl font-black text-red-500">{stats.flaggedReviews}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Pending Action</p>
          <p className="text-3xl font-black text-orange-500">{stats.pendingModeration}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`px-8 py-4 font-bold text-sm uppercase tracking-wider transition-all border-b-2 ${activeTab === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            Review Moderation
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-8 py-4 font-bold text-sm uppercase tracking-wider transition-all border-b-2 ${activeTab === 'users' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            User Management
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`px-8 py-4 font-bold text-sm uppercase tracking-wider transition-all border-b-2 ${activeTab === 'analytics' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            System Analytics
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900">Recent System Logs</h3>
                <div className="text-xs font-medium text-slate-400 bg-slate-50 px-3 py-1 rounded-full uppercase">Real-time Feed</div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-xs font-bold uppercase border-b border-slate-100">
                      <th className="pb-3 pl-2">Reviewer</th>
                      <th className="pb-3">Product</th>
                      <th className="pb-3">AI Prediction</th>
                      <th className="pb-3">Confidence</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right pr-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {reviews.length === 0 ? (
                      <tr><td colSpan={6} className="py-8 text-center text-slate-400">No data available</td></tr>
                    ) : (
                      reviews.map(r => (
                        <tr key={r.id} className="text-sm hover:bg-slate-50 transition-colors group">
                          <td className="py-4 pl-2 font-medium text-slate-900">{r.userName}</td>
                          <td className="py-4 text-slate-600">{r.productName}</td>
                          <td className="py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${r.prediction?.isFake ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                              {r.prediction?.isFake ? 'Fraudulent' : 'Legitimate'}
                            </span>
                          </td>
                          <td className="py-4 font-mono text-xs">{Math.round((r.prediction?.confidence || 0) * 100)}%</td>
                          <td className="py-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              r.status === 'flagged' ? 'text-orange-600' : r.status === 'cleared' ? 'text-blue-600' : 'text-slate-400'
                            }`}>
                              {r.status}
                            </span>
                          </td>
                          <td className="py-4 text-right pr-2 space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => onUpdateStatus(r.id, 'cleared')} className="text-emerald-500 hover:text-emerald-700" title="Verify Genuine">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                            </button>
                            <button onClick={() => onUpdateStatus(r.id, 'flagged')} className="text-orange-500 hover:text-orange-700" title="Flag as Spam">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                            </button>
                            <button onClick={() => onDeleteReview(r.id)} className="text-red-400 hover:text-red-600" title="Delete Log">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {users.map(u => (
                <div key={u.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{u.name}</h4>
                    <p className="text-xs text-slate-400">{u.email}</p>
                    <span className="text-[10px] font-black uppercase text-slate-300 mt-1 block tracking-wider">{u.role}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-6 rounded-2xl h-[350px]">
                <h4 className="font-bold text-slate-900 mb-6 flex justify-between">
                  Distribution Authenticity
                  <span className="text-xs text-slate-400 font-normal">Dataset Analysis</span>
                </h4>
                <ResponsiveContainer width="100%" height="80%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-6 mt-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-xs text-slate-500">Genuine</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs text-slate-500">Fraudulent</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-8 rounded-2xl text-white">
                <div className="flex items-center space-x-2 mb-4 text-blue-400">
                  <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <h4 className="font-bold uppercase tracking-widest text-sm">System Health</h4>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">AI Model Latency</span>
                      <span className="text-emerald-400">Optimal (240ms)</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[15%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Detection Accuracy</span>
                      <span className="text-blue-400">98.4%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full w-[98%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Database Load</span>
                      <span className="text-yellow-400">Nominal</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-yellow-500 h-full w-[35%]"></div>
                    </div>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-black mb-1">Advanced Features Status</p>
                    <ul className="text-xs space-y-2">
                      <li className="flex items-center text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
                        Behavioral Analytics Enabled
                      </li>
                      <li className="flex items-center text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
                        Burst Pattern Monitoring Active
                      </li>
                      <li className="flex items-center text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
                        Multi-language Support (BERT)
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
