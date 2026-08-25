import { MemberCategory, Procedural3DAvatarConfig, TeamMember } from '../types';

/**
 * Procedural 3D Character Avatar Generator Engine
 * Generates unique, role-specific 3D bust configurations and SVG renders
 */

export function getDefaultAvatarConfigForRole(category: MemberCategory, name: string): Procedural3DAvatarConfig {
  const isFemale = name.toUpperCase().includes('MISS') || name.toUpperCase().includes('MRS');

  switch (category) {
    case 'Manager':
      return {
        gender: isFemale ? 'female' : 'male',
        skinTone: '#E0AC69',
        hairStyle: isFemale ? 'female-waves' : 'executive-sidepart',
        hairColor: '#1A1110',
        suitColor: '#0A0A0A',
        lapelAccent: 'gold-crown',
        backgroundTheme: 'royal-gold',
        expression: 'authoritative',
      };

    case 'Assistant':
      return {
        gender: isFemale ? 'female' : 'male',
        skinTone: '#F3C590',
        hairStyle: isFemale ? 'female-chic' : 'sleek-fade',
        hairColor: '#2B1B17',
        suitColor: '#121212',
        lapelAccent: 'gold-star',
        backgroundTheme: 'luxury-obsidian',
        expression: 'executive',
      };

    case 'Coin Seller':
      return {
        gender: isFemale ? 'female' : 'male',
        skinTone: '#D1A374',
        hairStyle: isFemale ? 'female-chic' : 'sharp-crop',
        hairColor: '#1C1C1C',
        suitColor: '#1A1815',
        lapelAccent: 'gold-coin',
        backgroundTheme: 'amber-[#glow]',
        expression: 'confident',
      };

    case 'Admin':
      return {
        gender: isFemale ? 'female' : 'male',
        skinTone: isFemale ? '#E8B98A' : '#C68B59',
        hairStyle: isFemale ? 'female-waves' : 'executive-sidepart',
        hairColor: '#201815',
        suitColor: '#0E0F12',
        lapelAccent: 'gold-shield',
        backgroundTheme: 'dark-metallic',
        expression: 'authoritative',
      };

    default:
      return {
        gender: isFemale ? 'female' : 'male',
        skinTone: '#E0AC69',
        hairStyle: isFemale ? 'female-chic' : 'sleek-fade',
        hairColor: '#1A1A1A',
        suitColor: '#141414',
        lapelAccent: 'gold-star',
        backgroundTheme: 'luxury-obsidian',
        expression: 'approachable',
      };
  }
}

/**
 * Assigns or retrieves procedural avatar configuration for a team member
 */
export function getOrGenerateMemberAvatarConfig(member: TeamMember): Procedural3DAvatarConfig {
  if (member.proceduralAvatarConfig) {
    return member.proceduralAvatarConfig;
  }
  return getDefaultAvatarConfigForRole(member.category, member.name);
}
