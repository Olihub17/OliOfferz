import React, { useState, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { Camera, Plus, X, Loader2, CheckCircle2 } from 'lucide-react';

export const DealerDashboard: React.FC = () => {
  const { user, refreshProfile } = useContext(AuthContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const canPost = () => {
    if (!user?.lastPostedAt) return true;
    const lastPost = user.lastPostedAt.toDate();
    const now = new Date();
    const diff = now.getTime() - lastPost.getTime();
    return diff > 24 * 60 * 60 * 1000; // 24 hours
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!canPost()) {
      setError('You can only post once per day.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await addDoc(collection(db, 'offers'), {
        dealerId: user.uid,
        dealerName: user.displayName || 'Anonymous Dealer',
        dealerPhoto: user.photoURL,
        title,
        description,
        imageUrl,
        createdAt: serverTimestamp(),
      });

      await updateDoc(doc(db, 'users', user.uid), {
        lastPostedAt: serverTimestamp(),
      });

      setSuccess(true);
      setTitle('');
      setDescription('');
      setImageUrl('');
      refreshProfile();
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setError('Failed to post offer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'dealer') return null;

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-3xl shadow-xl mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-slate-900">Post Offer</h2>
        <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          Dealer
        </div>
      </div>

      {success ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Offer Posted!</h3>
          <p className="text-slate-500 mt-2">Your deal is now visible on the feed.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">Offer Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 50% Off All Pizzas!"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">Description</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell customers about your amazing deal..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all h-32 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">Image URL</label>
            <div className="relative">
              <input
                type="url"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
              <Camera className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
            {imageUrl && (
              <div className="mt-2 rounded-xl overflow-hidden aspect-video bg-slate-100 border border-slate-200">
                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            )}
          </div>

          {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading || !canPost()}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
            {canPost() ? 'Post Offer' : 'Come back tomorrow'}
          </button>
          
          {!canPost() && (
            <p className="text-xs text-slate-400 text-center italic">
              Dealers can post once every 24 hours.
            </p>
          )}
        </form>
      )}
    </div>
  );
};
