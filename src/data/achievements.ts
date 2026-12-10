export type AchievementCategory =
  | 'Certifications'
  | 'Academic'
  | 'Programming'
  | 'Hackathons'
  | 'Workshops';

export interface AchievementItem {
  id: string;
  title: string;
  issuerOrEvent: string;
  category: AchievementCategory;
  date: string;
  summary: string;
  credentialUrl?: string;
}

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'Certifications',
  'Academic',
  'Programming',
  'Hackathons',
  'Workshops',
];

/**
 * Add verified certifications, academic honors, programming contest records,
 * hackathon participations, or workshops here as they are earned.
 */
export const ACHIEVEMENTS: AchievementItem[] = [];
