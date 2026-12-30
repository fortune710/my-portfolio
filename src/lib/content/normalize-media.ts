import { normalizeMediaUrl } from '@/lib/storage/media-url';

import type { PortfolioContent, ProjectItem, SiteContent } from './types';

function normalizeSite(site: SiteContent): SiteContent {
  return {
    ...site,
    now: {
      ...site.now,
      image: normalizeMediaUrl(site.now.image),
      videoUrl: site.now.videoUrl ? normalizeMediaUrl(site.now.videoUrl) : site.now.videoUrl,
    },
    artists: site.artists.map((artist) => ({
      ...artist,
      image: normalizeMediaUrl(artist.image),
    })),
  };
}

function normalizeProject(project: ProjectItem): ProjectItem {
  return {
    ...project,
    image: normalizeMediaUrl(project.image),
    logo: normalizeMediaUrl(project.logo),
    videoUrl: project.videoUrl ? normalizeMediaUrl(project.videoUrl) : project.videoUrl,
  };
}

/** Rewrite private R2 API media URLs to a browser-safe public form. */
export function normalizePortfolioMedia(content: PortfolioContent): PortfolioContent {
  return {
    ...content,
    site: normalizeSite(content.site),
    projects: content.projects.map(normalizeProject),
  };
}
