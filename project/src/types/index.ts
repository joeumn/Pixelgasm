export interface User {
  id: number;
  username: string;
  email: string;
  avatar: string;
  isCreator: boolean;
  isPremium: boolean;
  tokens: number;
  followers: number;
  following: number;
  joinDate: string;
  bio: string;
  isVerified: boolean;
}

export interface Creator extends User {
  rating: number;
  contentCount: number;
  totalEarnings: number;
  monthlyViews: number;
  tags: string[];
  privateShowRate: number;
  isOnline: boolean;
  viewers: number;
  coverImage: string;
}

export interface Content {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  creator: string;
  creatorId: number;
  duration: string;
  views: string;
  rating: number;
  uploadDate: string;
  isPremium: boolean;
  isNew: boolean;
  category: string;
  tags: string[];
  videoUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  contentCount: number;
}

export interface ChatMessage {
  id: number;
  username: string;
  message: string;
  timestamp: Date;
  type: 'message' | 'tip' | 'system' | 'private';
  tokens?: number;
  isStreamer?: boolean;
  isModerator?: boolean;
  isVip?: boolean;
}

export interface LiveStream {
  id: number;
  performerName: string;
  title: string;
  thumbnail: string;
  viewers: string;
  isOnline: boolean;
  rating: number;
  tags: string[];
  isPremium: boolean;
  privateShowRate: number;
}

export type PageType = 
  | 'home'
  | 'categories' 
  | 'browse-categories'
  | 'live-cams'
  | 'live-streams'
  | 'creators'
  | 'top-creators'
  | 'premium'
  | 'premium-content'
  | 'new-releases'
  | 'search'
  | 'user-profile'
  | 'account-settings'
  | 'creator-settings'
  | 'upgrade-creator'
  | 'help-center'
  | 'contact-us'
  | 'safety-center'
  | 'report-content'
  | 'community-guidelines'
  | 'creator-hub'
  | 'upload-content'
  | 'monetization'
  | 'analytics'
  | 'creator-support'
  | 'privacy-policy'
  | 'terms-of-service'
  | 'dmca'
  | 'compliance-2257'
  | 'cookie-policy'
  | 'settings'
  | 'sign-in'
  | 'sign-up'
  | 'livestream'
  | 'content-detail';