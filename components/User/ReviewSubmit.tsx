
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Review } from '../../types';
import { analyzeReview } from '../../services/gemini';

interface ReviewSubmitProps {
  user: User;
  onAddReview: (review: Review) => void;
}

const ReviewSubmit: React.FC<ReviewSubmitProps> = ({ user, onAddReview }) => {
  const [productName, setProductName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !reviewText) {
      setError('Please fill in all fields');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    try {
      const analysis = await analyzeReview(reviewText);
      
      const newReview: Review = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        userName: user.name,
        productName,
        reviewText,
        prediction: analysis,
        status: analysis.isFake ? 'flagged' : 'pending',
        createdAt: new Date().toISOString()
      };

      onAddReview(newReview);
      navigate('/dashboard');
    } catch (err) {
      setError('AI Analysis failed. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Analyze New Review</h1>
        <p className="text-slate-500 mt-2">Submit a product review to verify its authenticity using our AI engine.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Product/Service Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Wireless Noise Canceling Headphones"
                disabled={isAnalyzing}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Review Content</label>
              <textarea
                required
                rows={8}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Paste the review text here..."
                disabled={isAnalyzing}
              />
              <p className="text-xs text-slate-400 mt-2">Longer reviews provide more data for better AI accuracy.</p>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 text-slate-600 hover:text-slate-900 font-medium mr-4"
                disabled={isAnalyzing}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isAnalyzing}
                className={`flex items-center space-x-2 px-8 py-3 rounded-xl font-semibold text-white transition-all shadow-lg ${isAnalyzing ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-100'}`}
              >
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing Analysis...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Run AI Check</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-bold text-blue-900 mb-1">Advanced NLP</h3>
          <p className="text-sm text-blue-800/70">Uses Gemini Pro models for deep linguistic pattern matching.</p>
        </div>
        <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100">
          <div className="w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="font-bold text-purple-900 mb-1">Confidence Scoring</h3>
          <p className="text-sm text-purple-800/70">Get a numerical probability score for every authenticity claim.</p>
        </div>
        <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
          <div className="w-10 h-10 bg-emerald-600 text-white rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-bold text-emerald-900 mb-1">XAI Reports</h3>
          <p className="text-sm text-emerald-800/70">Explainable AI details why a review was flagged as suspicious.</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmit;
