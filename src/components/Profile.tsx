import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthContext';
import { db } from '../firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { User, CreditCard, LogOut, ShieldCheck, Crown, Clock, CheckCircle2 } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, logout, refreshProfile } = useContext(AuthContext);
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async () => {
    if (!user) return;
    setSubscribing(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        subscriptionActive: true,
        subscriptionStartDate: serverTimestamp(),
      });
      await refreshProfile();
    } catch (err) {
      console.error(err);
    } finally {
      setSubscribing(false);
    }
  };

  if (!user) return null;

  return (
    <div className="p-6 max-w-md mx-auto space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-3xl shadow-xl p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-cyan-400" />
        <div className="w-24 h-24 rounded-full bg-slate-100 mx-auto mb-4 border-4 border-white shadow-lg overflow-hidden">
          {user.photoURL ? (
            <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
          ) : (
            <User className="w-full h-full p-6 text-slate-400" />
          )}
        </div>
        <h2 className="text-2xl font-black text-slate-900">{user.displayName || 'User'}</h2>
        <p className="text-slate-500 text-sm">{user.email}</p>
        
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 bg-slate-100 rounded-full text-xs font-bold uppercase tracking-wider text-slate-600">
          {user.role === 'client' ? <ShieldCheck className="w-3.5 h-3.5" /> : <Crown className="w-3.5 h-3.5" />}
          {user.role}
        </div>
      </div>

      {/* Subscription Section for Clients */}
      {user.role === 'client' && (
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
          {user.subscriptionActive ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Premium Active</h3>
                  <p className="text-emerald-400 text-xs font-medium">Enjoy unlimited offers</p>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm opacity-70">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Renews monthly</span>
                </div>
                <span>5 EGP / Month</span>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-black">Unlock Premium</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Get exclusive access to all discounts and offers across Egypt for just 5 EGP per month.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  </div>
                  <span>First 7 days FREE</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  </div>
                  <span>Unlimited scrolling & deals</span>
                </div>
              </div>

              <button 
                onClick={handleSubscribe}
                disabled={subscribing}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              >
                <CreditCard className="w-5 h-5" />
                {subscribing ? 'Processing...' : 'Start 7-Day Free Trial'}
              </button>
              <p className="text-[10px] text-center text-slate-500 uppercase tracking-widest font-bold">
                Then 5 EGP / Month • Cancel anytime
              </p>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <button 
          onClick={logout}
          className="w-full bg-white text-red-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-sm border border-slate-100 hover:bg-red-50 transition-all active:scale-95"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};
