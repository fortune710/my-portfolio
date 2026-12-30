'use server';

import { requireAdminSession } from '@/lib/auth/require-admin';
import { revalidatePortfolio } from '@/lib/content/revalidate';
import { patchSiteContent, slugify } from '@/lib/content/repository';
import type {
  AboutContent,
  ArtistItem,
  ContactContent,
  HeroContent,
  NowFeature,
} from '@/lib/content/types';
import { isMongoConfigured } from '@/lib/db/mongodb';

function requireMongo() {
  if (!isMongoConfigured()) {
    throw new Error('MongoDB is not configured');
  }
}

function str(formData: FormData, key: string, fallback = ''): string {
  return formData.get(key)?.toString() ?? fallback;
}

function lines(formData: FormData, key: string): string[] {
  return str(formData, key)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function csv(formData: FormData, key: string): string[] {
  return str(formData, key)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function saveHero(formData: FormData) {
  await requireAdminSession();
  requireMongo();

  const hero: HeroContent = {
    status: str(formData, 'status'),
    statusSub: str(formData, 'statusSub'),
    kicker: str(formData, 'kicker'),
    titleWords: lines(formData, 'titleWords'),
    ledeHtml: str(formData, 'ledeHtml'),
    primaryCta: {
      label: str(formData, 'primaryCtaLabel'),
      href: str(formData, 'primaryCtaHref'),
    },
    secondaryCta: {
      label: str(formData, 'secondaryCtaLabel'),
      href: str(formData, 'secondaryCtaHref'),
    },
    ticket: {
      jobNumber: str(formData, 'ticketJobNumber'),
      code: str(formData, 'ticketCode'),
      title: str(formData, 'ticketTitle'),
      subtitle: str(formData, 'ticketSubtitle'),
      client: str(formData, 'ticketClient'),
      status: str(formData, 'ticketStatus'),
      where: str(formData, 'ticketWhere'),
      year: str(formData, 'ticketYear'),
      stampHtml: str(formData, 'ticketStampHtml'),
    },
  };

  if (hero.titleWords.length === 0) {
    throw new Error('Title words are required (one word per line)');
  }

  await patchSiteContent({
    telemetryNow: str(formData, 'telemetryNow'),
    hero,
  });
  revalidatePortfolio();
}

export async function saveNow(formData: FormData) {
  await requireAdminSession();
  requireMongo();

  const paragraphs = formData
    .getAll('paragraphs')
    .map((v) => v.toString().trim())
    .filter(Boolean);

  const now: NowFeature = {
    eyebrow: str(formData, 'eyebrow'),
    title: str(formData, 'title'),
    image: str(formData, 'imageUrl'),
    imageAlt: str(formData, 'imageAlt'),
    imageCaption: str(formData, 'imageCaption'),
    headline: str(formData, 'headline'),
    paragraphs,
    chips: csv(formData, 'chips'),
    cta: {
      label: str(formData, 'ctaLabel'),
      href: str(formData, 'ctaHref'),
    },
    videoUrl: str(formData, 'videoUrl') || undefined,
  };

  if (!now.image) throw new Error('Cover image URL is required');

  await patchSiteContent({ now });
  revalidatePortfolio();
}

export async function saveAbout(formData: FormData) {
  await requireAdminSession();
  requireMongo();

  const paragraphsHtml = formData
    .getAll('paragraphsHtml')
    .map((v) => v.toString().trim())
    .filter(Boolean);
  const labels = formData.getAll('specLabel').map((v) => v.toString());
  const values = formData.getAll('specValue').map((v) => v.toString());
  const spec = labels
    .map((label, i) => ({ label: label.trim(), value: (values[i] || '').trim() }))
    .filter((row) => row.label || row.value);

  const about: AboutContent = {
    eyebrow: str(formData, 'eyebrow'),
    title: str(formData, 'title'),
    paragraphsHtml,
    spec,
  };

  await patchSiteContent({ about });
  revalidatePortfolio();
}

export async function saveContact(formData: FormData) {
  await requireAdminSession();
  requireMongo();

  const labels = formData.getAll('socialLabel').map((v) => v.toString());
  const hrefs = formData.getAll('socialHref').map((v) => v.toString());
  const socials = labels
    .map((label, i) => ({ label: label.trim(), href: (hrefs[i] || '').trim() }))
    .filter((row) => row.label || row.href);

  const contact: ContactContent = {
    eyebrow: str(formData, 'eyebrow'),
    title: str(formData, 'title'),
    lede: str(formData, 'lede'),
    email: str(formData, 'email'),
    socials,
  };

  await patchSiteContent({ contact });
  revalidatePortfolio();
}

export async function saveArtists(formData: FormData) {
  await requireAdminSession();
  requireMongo();

  const ids = formData.getAll('artistId').map((v) => v.toString());
  const names = formData.getAll('artistName').map((v) => v.toString());
  const images = formData.getAll('artistImage').map((v) => v.toString());
  const tilts = formData.getAll('artistTilt').map((v) => v.toString());
  const sortOrders = formData.getAll('artistSortOrder').map((v) => v.toString());

  const artists: ArtistItem[] = names
    .map((name, i) => {
      const trimmed = name.trim();
      if (!trimmed) return null;
      const id = (ids[i] || '').trim() || slugify(trimmed);
      const tiltRaw = Number(tilts[i]);
      const sortRaw = Number(sortOrders[i]);
      return {
        id,
        name: trimmed,
        image: (images[i] || '').trim(),
        tilt: Number.isFinite(tiltRaw) ? tiltRaw : 0,
        sortOrder: Number.isFinite(sortRaw) ? sortRaw : i,
      } satisfies ArtistItem;
    })
    .filter((a): a is ArtistItem => Boolean(a))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  for (const artist of artists) {
    if (!artist.image) throw new Error(`Image required for artist “${artist.name}”`);
  }

  await patchSiteContent({ artists });
  revalidatePortfolio();
}
