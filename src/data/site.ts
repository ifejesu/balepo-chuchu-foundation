/**
 * Foundation details. Everything a non-developer is likely to change lives in src/data.
 * Leave a value empty ('' or []) and the site hides it; nothing is ever shown as a placeholder.
 */
export const site = {
  name: 'Balepo Chuchu Foundation',
  country: 'Nigeria',
  countryCode: 'NG',
  description:
    'A Nigerian social impact organisation committed to promoting mental health awareness, strengthening emotional well-being and creating opportunities for young people to thrive.',
  footerStatement:
    'Promoting mental health awareness, strengthening emotional well-being and empowering young people through education, advocacy and storytelling.',

  /** Replace the typographic wordmark by setting `src` to a file in /public, e.g. '/logo.svg'. */
  logo: { lineOne: 'Balepo Chuchu', lineTwo: 'Foundation', src: '', srcOnDark: '' },

  contact: {
    email: '',
    phone: '',
    socials: [] as { label: string; url: string }[],
  },
}

export const mission =
  'To promote mental health awareness, strengthen emotional well-being and empower young people through education, advocacy, storytelling, community-based initiatives and strategic partnerships.'

export const vision =
  'To build a world where mental well-being is prioritised, every young person has the opportunity to thrive, and no individual feels invisible, unheard or unsupported.'

export const founder = {
  /** Broken into lines for the typographic treatment on the About page. */
  nameLines: ['Balepo', 'Chukwunweike', 'Michael'],
  knownAs: 'Chuchu',
  role: 'Founder, Balepo Chuchu Foundation',
  /**
   * Both optional. Add an official portrait to /public (e.g. '/founder.jpg') and an approved
   * message, one string per paragraph, and the section rearranges itself to include them.
   */
  portrait: null as null | { src: string; alt: string; width: number; height: number },
  message: [] as string[],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Work', to: '/#our-work' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Contact', to: '/get-involved#contact' },
]
