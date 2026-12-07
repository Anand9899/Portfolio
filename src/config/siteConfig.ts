/**
 * Centralized profile metadata, external URLs, and integration endpoints.
 * Keeps contact handles and repository links in a single source of truth.
 */
export const SITE_CONFIG = {
  fullName: 'Anand Kumar Mishra',
  shortBrand: 'ANAND',
  roleTitle: '.NET Full Stack Developer',
  locationShort: 'Ashok Nagar, Delhi',
  locationFull: 'Ashok Nagar, Delhi, India',
  phoneDisplay: '+91-95769 89908',
  phoneHref: 'tel:+919576989908',
  email: 'anandmishra02.com@gmail.com',
  emailHref: 'mailto:anandmishra02.com@gmail.com',
  whatsappUrl:
    'https://wa.me/919576989908?text=Hi%20Anand,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!',
  githubUrl: 'https://github.com/Anand9899',
  linkedinUrl: 'https://www.linkedin.com/in/anand-kumar-mishra-3b4a9717a/',
  instagramHandle: '@its_anand_kashyap',
  instagramUrl: 'https://www.instagram.com/its_anand_kashyap/',
  resumeFileName: 'Anand Kumar Mishra.pdf',
  resumeAssetQuery: 'Anand%20Kumar%20Mishra.pdf?v=20261203',
  themeStorageKey: 'anand_portfolio_theme',
  web3FormsEndpoint: 'https://api.web3forms.com/submit',
  /** Web3Forms access key (public client-side submission identifier). */
  web3FormsFallbackKey: 'bf109ef7-0c67-4c92-a867-61ac4a6c4627',
} as const
