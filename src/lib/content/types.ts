/** Shared portfolio content shapes used by MongoDB, static fallback, and UI. */

export interface HeroContent {
  status: string;
  statusSub: string;
  kicker: string;
  /** Words rendered with staggered --wi animation indices. */
  titleWords: string[];
  ledeHtml: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  ticket: {
    jobNumber: string;
    code: string;
    title: string;
    subtitle: string;
    client: string;
    status: string;
    where: string;
    year: string;
    stampHtml: string;
  };
}

export interface NowFeature {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  headline: string;
  paragraphs: string[];
  chips: string[];
  cta: { label: string; href: string };
  videoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  when: string;
  role: string;
  company: string;
  companyUrl: string;
  description: string;
  sortOrder: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  link: string;
  github?: string;
  image: string;
  imageAlt: string;
  logo: string;
  number: string;
  meta: string;
  type: string;
  year: string;
  tilt: number;
  featured?: boolean;
  in_development?: boolean;
  case_study?: string;
  skills: string[];
  videoUrl?: string;
  sortOrder: number;
  /** Archive / "more" card without logo/image plate art. */
  isArchive?: boolean;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphsHtml: string[];
  spec: { label: string; value: string }[];
}

export interface ArtistItem {
  id: string;
  name: string;
  image: string;
  tilt: number;
  sortOrder: number;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  lede: string;
  email: string;
  socials: { label: string; href: string }[];
}

export interface SiteContent {
  telemetryNow: string;
  hero: HeroContent;
  now: NowFeature;
  about: AboutContent;
  contact: ContactContent;
  artists: ArtistItem[];
}

export interface PortfolioContent {
  site: SiteContent;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  source: 'mongodb' | 'static';
}
