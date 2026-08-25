import { TeamMember, HierarchyLevel, NetworkNode } from '../types';
import heroBgImage from '../assets/images/sahir_hero_bg_1787506133633.jpg';
import logoEmblemImage from '../assets/images/sahir_emblem_logo_1787506147667.jpg';

import avatarMrSahir from '../assets/images/avatar_mr_sahir_1787507438897.jpg';
import avatarMrJaani from '../assets/images/avatar_mr_jaani_1787507455941.jpg';
import avatarMrZawyar from '../assets/images/avatar_mr_zawyar_1787507476806.jpg';
import avatarPardanacheen from '../assets/images/avatar_pardanacheen_1787507490620.jpg';
import avatarMrLiger from '../assets/images/avatar_mr_liger_1787507506936.jpg';
import avatarMrFeeling from '../assets/images/avatar_mr_feeling_1787507522962.jpg';
import avatarMrSultan from '../assets/images/avatar_mr_sultan_1787507544621.jpg';
import avatarMissNatasha from '../assets/images/avatar_miss_natasha_1787507561470.jpg';
import avatarMissSahiba from '../assets/images/avatar_miss_sahiba_1787507578205.jpg';

export { heroBgImage, logoEmblemImage };

export const MANAGER_MEMBER: TeamMember = {
  id: 'mgr-sahir',
  name: 'MR SAHIR',
  position: 'Manager',
  category: 'Manager',
  roleBadge: 'Executive Director',
  profileImage: avatarMrSahir,
  proceduralAvatarConfig: {
    gender: 'male',
    skinTone: '#E0AC69',
    hairStyle: 'executive-sidepart',
    hairColor: '#1A1110',
    suitColor: '#0A0A0A',
    lapelAccent: 'gold-crown',
    backgroundTheme: 'royal-gold',
    expression: 'authoritative',
  },
  description: 'Chief Leader and Visionary driving the organizational excellence, strategy, and overall growth of TEAM MR SAHIR.',
  verifiedWhatsApp: '+44 7598 921178',
  displayOrder: 1,
  isActive: true,
  socials: {
    whatsapp: 'https://wa.me/447598921178'
  }
};

export const ASSISTANTS_MEMBERS: TeamMember[] = [
  {
    id: 'asst-jaani',
    name: 'MR JAANI',
    position: 'Assistant',
    category: 'Assistant',
    roleBadge: 'Senior Assistant',
    profileImage: avatarMrJaani,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#F3C590',
      hairStyle: 'sleek-fade',
      hairColor: '#2B1B17',
      suitColor: '#121212',
      lapelAccent: 'gold-star',
      backgroundTheme: 'luxury-obsidian',
      expression: 'executive',
    },
    description: 'Executive assistant supporting core managerial workflows and operational coordination.',
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'asst-zawyar',
    name: 'MR ZAWYAR',
    position: 'Assistant',
    category: 'Assistant',
    roleBadge: 'Operations Assistant',
    profileImage: avatarMrZawyar,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#D1A374',
      hairStyle: 'sharp-crop',
      hairColor: '#1C1C1C',
      suitColor: '#1A1815',
      lapelAccent: 'gold-star',
      backgroundTheme: 'luxury-obsidian',
      expression: 'confident',
    },
    description: 'Assisting in team management, strategic communications, and daily execution.',
    displayOrder: 2,
    isActive: true,
  },
  {
    id: 'asst-pardanacheen',
    name: 'MR PARDANASHEEN',
    position: 'Assistant',
    category: 'Assistant',
    roleBadge: 'Executive Assistant',
    profileImage: avatarPardanacheen,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#C68B59',
      hairStyle: 'executive-sidepart',
      hairColor: '#201815',
      suitColor: '#0E0F12',
      lapelAccent: 'gold-star',
      backgroundTheme: 'dark-metallic',
      expression: 'authoritative',
    },
    description: 'Special assistant coordinating key administrative channels and team liaison.',
    displayOrder: 3,
    isActive: true,
  }
];

export const COIN_SELLERS_MEMBERS: TeamMember[] = [
  {
    id: 'cs-liger',
    name: 'MR LIGER',
    position: 'Coin Seller',
    category: 'Coin Seller',
    roleBadge: 'Lead Coin Merchant',
    profileImage: avatarMrLiger,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#E0AC69',
      hairStyle: 'executive-sidepart',
      hairColor: '#111111',
      suitColor: '#121212',
      lapelAccent: 'gold-coin',
      backgroundTheme: 'amber-[#glow]',
      expression: 'authoritative',
    },
    description: 'Official verified coin seller overseeing digital asset trade and distribution.',
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'cs-feeling',
    name: 'MR FEELING',
    position: 'Coin Seller',
    category: 'Coin Seller',
    roleBadge: 'Verified Merchant',
    profileImage: avatarMrFeeling,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#F3C590',
      hairStyle: 'sleek-fade',
      hairColor: '#2A1A10',
      suitColor: '#181818',
      lapelAccent: 'gold-coin',
      backgroundTheme: 'amber-[#glow]',
      expression: 'confident',
    },
    description: 'Official team coin partner facilitating transactions and account services.',
    displayOrder: 2,
    isActive: true,
  }
];

export const ADMINS_MEMBERS: TeamMember[] = [
  {
    id: 'adm-sultan',
    name: 'MR SULTAN',
    position: 'Admin',
    category: 'Admin',
    roleBadge: 'Head Administrator',
    profileImage: avatarMrSultan,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#D1A374',
      hairStyle: 'executive-sidepart',
      hairColor: '#1A1A1A',
      suitColor: '#0A0A0A',
      lapelAccent: 'gold-shield',
      backgroundTheme: 'dark-metallic',
      expression: 'authoritative',
    },
    description: 'Leading administrative protocol enforcement, group operations, and member oversight.',
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'adm-liger',
    name: 'MR LIGER',
    position: 'Admin',
    category: 'Admin',
    roleBadge: 'Senior Administrator',
    profileImage: avatarMrLiger,
    proceduralAvatarConfig: {
      gender: 'male',
      skinTone: '#E0AC69',
      hairStyle: 'executive-sidepart',
      hairColor: '#111111',
      suitColor: '#121212',
      lapelAccent: 'gold-shield',
      backgroundTheme: 'dark-metallic',
      expression: 'authoritative',
    },
    description: 'Overseeing network administration, transaction security, and operational compliance.',
    displayOrder: 2,
    isActive: true,
  },
  {
    id: 'adm-natasha',
    name: 'MISS NATASHA',
    position: 'Admin',
    category: 'Admin',
    roleBadge: 'Executive Administrator',
    profileImage: avatarMissNatasha,
    proceduralAvatarConfig: {
      gender: 'female',
      skinTone: '#E8B98A',
      hairStyle: 'female-waves',
      hairColor: '#1C1210',
      suitColor: '#111111',
      lapelAccent: 'gold-shield',
      backgroundTheme: 'royal-gold',
      expression: 'executive',
    },
    description: 'Managing host relations, onboarding standards, and community moderation.',
    displayOrder: 3,
    isActive: true,
  },
  {
    id: 'adm-sahiba',
    name: 'MISS SAHIBA',
    position: 'Admin',
    category: 'Admin',
    roleBadge: 'Operations Administrator',
    profileImage: avatarMissSahiba,
    proceduralAvatarConfig: {
      gender: 'female',
      skinTone: '#F3C590',
      hairStyle: 'female-chic',
      hairColor: '#2B1B17',
      suitColor: '#161616',
      lapelAccent: 'gold-shield',
      backgroundTheme: 'luxury-obsidian',
      expression: 'approachable',
    },
    description: 'Coordinating event moderation, agency administration, and support channels.',
    displayOrder: 4,
    isActive: true,
  }
];

export const ALL_VERIFIED_MEMBERS: TeamMember[] = [
  MANAGER_MEMBER,
  ...ASSISTANTS_MEMBERS,
  ...ADMINS_MEMBERS,
  ...COIN_SELLERS_MEMBERS,
];

export const HIERARCHY_LEVELS: HierarchyLevel[] = [
  {
    id: 'lvl-manager',
    title: 'MANAGER',
    category: 'Manager',
    description: 'The supreme leadership tier guiding organization vision, overall strategy, and executive decision-making.',
    countInfo: '1 Verified Leader',
    iconName: 'Crown',
    order: 1,
    members: [MANAGER_MEMBER]
  },
  {
    id: 'lvl-admins',
    title: 'ADMINS',
    category: 'Admin',
    description: 'Direct administrative division maintaining operational discipline, agency policies, and cross-team execution.',
    countInfo: '4 Verified Administrators',
    iconName: 'Shield',
    order: 2,
    members: ADMINS_MEMBERS
  },
  {
    id: 'lvl-bds',
    title: 'BUSINESS DEVELOPERS (BDs)',
    category: 'BD',
    description: 'Business development officers expanding partnerships, agency growth, and network acquisitions.',
    countInfo: 'Active Tier • Open Placement',
    iconName: 'TrendingUp',
    order: 3,
    members: []
  },
  {
    id: 'lvl-agents',
    title: 'AGENTS',
    category: 'Agent',
    description: 'Field agents and community leaders managing host portfolios, talent scouting, and performance growth.',
    countInfo: 'Active Tier • Open Placement',
    iconName: 'Users',
    order: 4,
    members: []
  },
  {
    id: 'lvl-hosts',
    title: 'HOSTS',
    category: 'Host',
    description: 'Broadcasters and content creators delivering engagement, live performances, and community presence.',
    countInfo: 'Active Tier • Open Placement',
    iconName: 'Mic',
    order: 5,
    members: []
  }
];

export const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'node-sahir',
    label: 'MR SAHIR',
    role: 'MANAGER',
    category: 'Manager',
    x: 50,
    y: 12,
    connections: ['node-admins'],
    membersCount: 1,
  },
  {
    id: 'node-admins',
    label: 'ADMINISTRATORS',
    role: 'ADMINS (4)',
    category: 'Admin',
    x: 50,
    y: 32,
    connections: ['node-bds'],
    membersCount: 4,
  },
  {
    id: 'node-bds',
    label: 'BUSINESS DEVELOPERS',
    role: 'BD TIER',
    category: 'BD',
    x: 50,
    y: 52,
    connections: ['node-agents'],
    membersCount: 0,
  },
  {
    id: 'node-agents',
    label: 'AGENTS NETWORK',
    role: 'AGENTS TIER',
    category: 'Agent',
    x: 50,
    y: 72,
    connections: ['node-hosts'],
    membersCount: 0,
  },
  {
    id: 'node-hosts',
    label: 'HOSTS & TALENT',
    role: 'HOSTS TIER',
    category: 'Host',
    x: 50,
    y: 92,
    connections: [],
    membersCount: 0,
  }
];
