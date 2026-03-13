import React, { useContext, useState } from 'react';
import { AuthProvider, AuthContext } from './AuthContext';
import { Feed } from './components/Feed';
import { Landing } from './components/Landing';
import { Profile } from './components/Profile';
import { DealerDashboard } from './components/DealerDashboard';
import { Home, User, PlusCircle, LayoutDashboard, Loader2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const AppContent: React.FC = () => {
  const { user, loading } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState<'feed' | 'profile' | 'dealer'>('feed');

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Landing />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Main Content */}
      <main className="h-full">
        {activeTab === 'feed' && <Feed />}
        {activeTab === 'profile' && <Profile />}
        {activeTab === 'dealer' && user.role === 'dealer' && <DealerDashboard />}
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200 px-6 py-3 z-50">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <button 
            onClick={() => setActiveTab('feed')}
            className={cn(
              "flex flex-col items-center gap-1 transition-all",
              activeTab === 'feed' ? "text-emerald-500" : "text-slate-400"
            )}
          >
            <Home className={cn("w-6 h-6", activeTab === 'feed' && "fill-emerald-500/10")} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Feed</span>
          </button>

          {user.role === 'dealer' && (
            <button 
              onClick={() => setActiveTab('dealer')}
              className={cn(
                "flex flex-col items-center gap-1 transition-all",
                activeTab === 'dealer' ? "text-emerald-500" : "text-slate-400"
              )}
            >
              <PlusCircle className={cn("w-6 h-6", activeTab === 'dealer' && "fill-emerald-500/10")} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Post</span>
            </button>
          )}

          <button 
            onClick={() => setActiveTab('profile')}
            className={cn(
              "flex flex-col items-center gap-1 transition-all",
              activeTab === 'profile' ? "text-emerald-500" : "text-slate-400"
            )}
          >
            <User className={cn("w-6 h-6", activeTab === 'profile' && "fill-emerald-500/10")} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
