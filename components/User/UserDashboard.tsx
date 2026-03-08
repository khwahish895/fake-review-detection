
import React from 'react';
import { Link } from 'react-router-dom';
import { User, Review } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UserDashboardProps {
  user: User;
  reviews: Review[];
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, reviews }) => {
  const fakeCount = reviews.filter(r => r.prediction?.isFake).length;
  const genuineCount = reviews.length - fakeCount;

  const chartData = reviews.slice(0, 7).reverse().map(r => ({
    name: r.productName.substring(0, 10),
    confidence: r.prediction?.confidence || 0
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome, {user.name}</h1>
          <p className="text-slate-500 mt-1">Monitor your review history and AI analysis status.</p>
        </div>
        <Link 
          to="/submit" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-100 transition-all flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>New Analysis</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">Total Scans</p>
          <p className="text-4xl font-bold text-slate-900">{reviews.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">Suspected Fraud</p>
          <p className="text-4xl font-bold text-red-600">{fakeCount}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">Verified Genuine</p>
          <p className="text-4xl font-bold text-emerald-600">{genuineCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Recent History</h3>
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-12 text-center rounded-2xl">
                <p className="text-slate-400">No reviews scanned yet.</p>
                <Link to="/submit" className="text-blue-600 font-semibold mt-2 inline-block">Start your first analysis</Link>
              </div>
            ) : (
              reviews.map(review => (
                <div key={review.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                          review.prediction?.isFake ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {review.prediction?.isFake ? 'Fake' : 'Genuine'}
                        </span>
                        <span className="text-slate-400 text-xs">•</span>
                        <span className="text-slate-400 text-xs">{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-bold text-lg text-slate-900 mb-1">{review.productName}</h4>
                      <p className="text-slate-600 text-sm line-clamp-2 italic">"{review.reviewText}"</p>
                      
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-slate-50 rounded-xl">
                          <p className="text-xs font-bold text-slate-400 uppercase mb-1">AI Explanation</p>
                          <p className="text-xs text-slate-700 leading-relaxed">{review.prediction?.explanation}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl">
                          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Keywords Identified</p>
                          <div className="flex flex-wrap gap-1">
                            {review.prediction?.keywords.map(kw => (
                              <span key={kw} className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-500">{kw}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-center min-w-[100px]">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-1">Confidence</p>
                      <div className="text-2xl font-black text-blue-600">
                        {Math.round((review.prediction?.confidence || 0) * 100)}%
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-1000" 
                          style={{ width: `${(review.prediction?.confidence || 0) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Analysis Trend</h3>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[300px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorConf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <YAxis domain={[0, 1]} hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="confidence" stroke="#3b82f6" fillOpacity={1} fill="url(#colorConf)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-300 italic text-sm">
                Need more data for chart
              </div>
            )}
            <p className="text-center text-xs text-slate-400 mt-2 font-medium">Model Confidence Trend</p>
          </div>

          <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-200">
            <h4 className="font-bold text-lg mb-2">Need Help?</h4>
            <p className="text-blue-100 text-sm mb-4 leading-relaxed">Ask our AI Assistant in the bottom right corner for insights about review fraud detection patterns.</p>
            <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-bold transition-all w-full">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
