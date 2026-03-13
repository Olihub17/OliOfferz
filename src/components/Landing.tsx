import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { ShoppingBag, ShieldCheck, Crown, ArrowRight } from 'lucide-react';

export const Landing: React.FC = () => {
  const { signIn } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-200 mb-8 rotate-3">
        <ShoppingBag className="w-10 h-10 text-white" />
      </div>
      
      <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4">
        Offer<span className="text-emerald-500">Snap</span>
      </h1>
      <p className="text-slate-500 text-lg max-w-xs mb-12 leading-relaxed">
        The best discounts and offers in Egypt, right at your fingertips.
      </p>

      <div className="w-full max-w-sm space-y-4">
        <button 
          onClick={() => signIn('client')}
          className="w-full bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 flex items-center gap-4 text-left hover:scale-[1.02] transition-all active:scale-95 group"
        >
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900">Join as Client</h3>
            <p className="text-xs text-slate-500">Find amazing deals & save money</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
        </button>

        <button 
          onClick={() => signIn('dealer')}
          className="w-full bg-slate-900 p-6 rounded-3xl shadow-xl shadow-slate-900/20 flex items-center gap-4 text-left hover:scale-[1.02] transition-all active:scale-95 group"
        >
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white">
            <Crown className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white">Join as Dealer</h3>
            <p className="text-xs text-slate-400">Post your offers for free</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
        </button>
      </div>

      <p className="mt-12 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
        Secure Login with Google
      </p>
    </div>
  );
};
