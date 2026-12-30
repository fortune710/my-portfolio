import { unstable_cache } from 'next/cache';

import { getDb, isMongoConfigured } from '@/lib/db/mongodb';

import { normalizePortfolioMedia } from './normalize-media';
import { getStaticPortfolioContent } from './static';
import type {
  ExperienceItem,
  PortfolioContent,
  ProjectItem,
  SiteContent,
} from './types';

export const PORTFOLIO_CACHE_TAG = 'portfolio-content';
/** Prefixed so this app never collides with unrelated data in a shared cluster. */
export const COLLECTIONS = {
  site: 'portfolio_site',
  experience: 'portfolio_experience',
  projects: 'portfolio_projects',
} as const;

const SITE_DOC_ID = 'main';

type SiteDoc = SiteContent & { _id: string };
type ExperienceDoc = ExperienceItem & { _id?: string };
type ProjectDoc = ProjectItem & { _id?: string };

export async function fetchPortfolioFromMongo(): Promise<PortfolioContent | null> {
  if (!isMongoConfigured()) return null;

  try {
    const db = await getDb();
    const [site, experience, projects] = await Promise.all([
      db.collection<SiteDoc>(COLLECTIONS.site).findOne({ _id: SITE_DOC_ID }),
      db
        .collection<ExperienceDoc>(COLLECTIONS.experience)
        .find({})
        .sort({ sortOrder: 1 })
        .toArray(),
      db
        .collection<ProjectDoc>(COLLECTIONS.projects)
        .find({})
        .sort({ sortOrder: 1 })
        .toArray(),
    ]);

    // Reachable DB with empty / unseeded portfolio_* collections → static fallback.
    // Experience may be empty after admin deletes the last row; site + projects are required.
    if (!site || projects.length === 0) {
      return null;
    }

    const { _id: _siteId, ...siteContent } = site;

    return normalizePortfolioMedia({
      site: siteContent,
      experience: experience.map(({ _id, ...rest }) => rest as ExperienceItem),
      projects: projects.map(({ _id, ...rest }) => rest as ProjectItem),
      source: 'mongodb',
    });
  } catch (error) {
    console.error('[portfolio] MongoDB read failed; falling back to static content', error);
    return null;
  }
}

async function loadPortfolioContentUncached(): Promise<PortfolioContent> {
  const fromMongo = await fetchPortfolioFromMongo();
  return fromMongo ?? getStaticPortfolioContent();
}

/** Cached portfolio content for the public site (ISR / tag revalidation). */
export function getPortfolioContent() {
  return unstable_cache(loadPortfolioContentUncached, ['portfolio-content-v1'], {
    revalidate: 3600,
    tags: [PORTFOLIO_CACHE_TAG],
  })();
}

/** Uncached read for admin UI (still falls back to static if collections empty). */
export async function getPortfolioContentFresh(): Promise<PortfolioContent> {
  return loadPortfolioContentUncached();
}

/**
 * Admin project list: Mongo only. Empty collections → [] (do not surface static
 * rows as if they were editable DB documents).
 */
export async function getProjects(): Promise<ProjectItem[]> {
  const fromMongo = await fetchPortfolioFromMongo();
  if (!fromMongo) return [];
  return fromMongo.projects.filter((p) => !p.isArchive);
}

/** Admin experience list: Mongo only (never surface static rows as editable). */
export async function getExperiences(): Promise<ExperienceItem[]> {
  if (!isMongoConfigured()) return [];
  try {
    const db = await getDb();
    const rows = await db
      .collection<ExperienceDoc>(COLLECTIONS.experience)
      .find({})
      .sort({ sortOrder: 1 })
      .toArray();
    return rows.map(({ _id, ...rest }) => rest as ExperienceItem);
  } catch (error) {
    console.error('[portfolio] experience admin read failed', error);
    return [];
  }
}

export async function getProjectById(id: string): Promise<ProjectItem | undefined> {
  const projects = await getProjects();
  return projects.find((p) => p.id === id || p.slug === id);
}

export async function upsertSiteContent(site: SiteContent): Promise<void> {
  const db = await getDb();
  await db.collection<{ _id: string }>(COLLECTIONS.site).updateOne(
    { _id: SITE_DOC_ID },
    { $set: { ...site, updatedAt: new Date() } },
    { upsert: true },
  );
}

/**
 * Atomically `$set` only the supplied site fields. If the doc is missing,
 * seed from static first so untouched sections are initialized once.
 */
export async function patchSiteContent(patch: Partial<SiteContent>): Promise<void> {
  const db = await getDb();
  const col = db.collection<{ _id: string }>(COLLECTIONS.site);
  const existing = await col.findOne({ _id: SITE_DOC_ID });
  if (!existing) {
    await upsertSiteContent({ ...getStaticPortfolioContent().site, ...patch });
    return;
  }
  await col.updateOne(
    { _id: SITE_DOC_ID },
    { $set: { ...patch, updatedAt: new Date() } },
  );
}

export async function upsertExperience(items: ExperienceItem[]): Promise<void> {
  const db = await getDb();
  const col = db.collection(COLLECTIONS.experience);
  for (const item of items) {
    await col.updateOne(
      { id: item.id },
      { $set: { ...item, updatedAt: new Date() } },
      { upsert: true },
    );
  }
}

export async function upsertExperienceItem(item: ExperienceItem): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTIONS.experience).updateOne(
    { id: item.id },
    { $set: { ...item, updatedAt: new Date() } },
    { upsert: true },
  );
}

export async function deleteExperience(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTIONS.experience).deleteOne({ id });
}

export async function upsertProjects(items: ProjectItem[]): Promise<void> {
  const db = await getDb();
  const col = db.collection(COLLECTIONS.projects);
  for (const item of items) {
    await col.updateOne(
      { id: item.id },
      { $set: { ...item, updatedAt: new Date() } },
      { upsert: true },
    );
  }
}

export async function createProject(item: ProjectItem): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTIONS.projects).updateOne(
    { id: item.id },
    { $set: { ...item, createdAt: new Date(), updatedAt: new Date() } },
    { upsert: true },
  );
}

export async function updateProject(
  id: string,
  patch: Partial<ProjectItem>,
): Promise<void> {
  const db = await getDb();
  const { id: _ignore, ...rest } = patch;
  await db.collection(COLLECTIONS.projects).updateOne(
    { id },
    { $set: { ...rest, updatedAt: new Date() } },
  );
}

export async function deleteProject(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTIONS.projects).deleteOne({ id });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
}
