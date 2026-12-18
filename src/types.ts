export type RouteId =
  | 'home'
  | 'work'
  | 'case-study-luxefurnish'
  | 'about'
  | 'contact';

export interface NavigateOptions {
  anchor?: string;
}

export const PORTFOLIO_ASSETS = {
  profilePortrait: '/src/assets/images/deep_khandhar_portrait.jpg',
  developerStudio:
    '/src/assets/images/developer_studio_still_life_1797350165642.jpg',
  luxefurnishHero: '/src/assets/images/luxefurnish_hero_1797350165336.jpg',
  aksharMandirHero: '/src/assets/images/akshar_mandir_hero_1797350165608.jpg',
  luxefurnishAdmin:
    '/src/assets/images/luxefurnish_admin_preview_1797350165910.jpg',
  resumeForgeHero: '/src/assets/images/resumeforge_hero.jpg',
  gymFitnessHero: '/src/assets/images/gym_fitness_hero.jpg',
  vedicServicesHero: '/src/assets/images/vedic_services_hero.jpg',
  resumePdf: '/Deep_Khandhar_Resume.pdf',
} as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/Deep-AI07',
  linkedin: 'https://www.linkedin.com/in/deep-khandhar',
  email: 'deepkhandhar2005@gmail.com',
  phone: '+91 90232 30569',
  phoneHref: 'tel:+919023230569',
} as const;
