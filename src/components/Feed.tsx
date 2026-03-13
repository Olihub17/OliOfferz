import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { Offer } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, ShoppingBag, User } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Feed: React.FC = () => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'offers'), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newOffers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Offer));
      setOffers(newOffers);
    });
    return unsubscribe;
  }, []);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const index = Math.round(containerRef.current.scrollTop / window.innerHeight);
    setActiveIndex(index);
  };

  if (offers.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">No offers yet</p>
          <p className="text-sm opacity-50">Check back later for amazing deals!</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black no-scrollbar"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {offers.map((offer, index) => (
        <div key={offer.id} className="h-screen w-full snap-start relative flex flex-col justify-end">
          {/* Background Image */}
          <img 
            src={offer.imageUrl} 
            alt={offer.title}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />

          {/* Content */}
          <div className="relative z-10 p-6 pb-24 text-white">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-white/20 overflow-hidden border border-white/30 mr-3">
                {offer.dealerPhoto ? (
                  <img src={offer.dealerPhoto} alt={offer.dealerName} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-full h-full p-2" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">{offer.dealerName}</h3>
                <p className="text-xs opacity-70">Dealer</p>
              </div>
            </div>

            <h2 className="text-2xl font-black mb-2 tracking-tight">{offer.title}</h2>
            <p className="text-sm opacity-90 line-clamp-3 mb-4 max-w-[80%]">
              {offer.description}
            </p>

            <div className="flex gap-2">
              <button className="bg-emerald-500 text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 active:scale-95 transition-transform">
                Get Deal
              </button>
            </div>
          </div>

          {/* Side Actions */}
          <div className="absolute right-4 bottom-32 z-20 flex flex-col gap-6 items-center">
            <div className="flex flex-col items-center">
              <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform">
                <Heart className="w-6 h-6 text-white" />
              </button>
              <span className="text-white text-xs mt-1 font-medium">Like</span>
            </div>
            <div className="flex flex-col items-center">
              <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform">
                <MessageCircle className="w-6 h-6 text-white" />
              </button>
              <span className="text-white text-xs mt-1 font-medium">Chat</span>
            </div>
            <div className="flex flex-col items-center">
              <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform">
                <Share2 className="w-6 h-6 text-white" />
              </button>
              <span className="text-white text-xs mt-1 font-medium">Share</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
