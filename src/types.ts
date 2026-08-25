export type MemberCategory = 
  | 'Manager'
  | 'Assistant'
  | 'Admin'
  | 'Coin Seller'
  | 'BD'
  | 'Agent'
  | 'Host';

export interface Procedural3DAvatarConfig {
  gender: 'male' | 'female';
  skinTone: string;
  hairStyle: 'executive-sidepart' | 'sleek-fade' | 'female-waves' | 'female-chic' | 'sharp-crop';
  hairColor: string;
  suitColor: string;
  lapelAccent: 'gold-crown' | 'gold-star' | 'gold-shield' | 'gold-coin' | 'gold-[#accent]';
  backgroundTheme: 'luxury-obsidian' | 'royal-gold' | 'dark-metallic' | 'amber-[#glow]';
  expression: 'authoritative' | 'executive' | 'confident' | 'approachable';
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  category: MemberCategory;
  roleBadge: string;
  profileImage?: string;
  proceduralAvatarConfig?: Procedural3DAvatarConfig;
  description?: string;
  verifiedWhatsApp?: string;
  displayOrder: number;
  isActive: boolean;
  socials?: {
    whatsapp?: string;
  };
}

export interface HierarchyLevel {
  id: string;
  title: string;
  category: MemberCategory;
  description: string;
  countInfo: string;
  iconName: string;
  order: number;
  members: TeamMember[];
}

export interface NetworkNode {
  id: string;
  label: string;
  role: string;
  category: MemberCategory;
  x: number;
  y: number;
  connections: string[];
  membersCount: number;
}
