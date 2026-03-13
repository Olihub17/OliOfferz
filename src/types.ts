import { Timestamp } from 'firebase/firestore';

export type UserRole = 'client' | 'dealer';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  subscriptionActive?: boolean;
  subscriptionStartDate?: Timestamp;
  lastPostedAt?: Timestamp;
}

export interface Offer {
  id: string;
  dealerId: string;
  dealerName: string;
  dealerPhoto: string | null;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: Timestamp;
}
