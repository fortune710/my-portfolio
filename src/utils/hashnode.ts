export type WritingPost = {
  title: string;
  subtitle: string;
  url: string;
  readTimeInMinutes: number;
  /** Local asset slug under /assets/writing/, or absolute image URL, or empty for fallback tile. */
  image: string;
};

export const HASHNODE_HOST = 'fortunethedev.hashnode.dev';
export const HASHNODE_HOME = `https://${HASHNODE_HOST}/`;

/** Local thumbnail filenames used by the original static writing list. */
const LOCAL_THUMBS: Record<string, string> = {
  'wtf-are-sitemaps': 'sitemaps',
  'terraform-for-beginners': 'terraform',
  'making-caching-efficient': 'caching-efficient',
  'what-exactly-is-caching': 'what-is-caching',
  'react-best-practices-2': 'react-bp-2',
  'basics-of-authentication': 'auth',
  'react-best-practices': 'react-bp',
  'utility-types-ts': 'utility-types',
  'react-components-the-right-way': 'react-components',
};

/** Last-known-good snapshot if both GraphQL and RSS fail. */
export const FALLBACK_WRITING: WritingPost[] = [
  {
    title: 'WTF are Sitemaps??',
    subtitle: 'Why should we care about sitemaps',
    readTimeInMinutes: 3,
    image: 'sitemaps',
    url: 'https://fortunethedev.hashnode.dev/wtf-are-sitemaps',
  },
  {
    title: 'A Beginner’s Guide to Terraform',
    subtitle: 'How I switched from AWS to GCP in a matter of minutes',
    readTimeInMinutes: 4,
    image: 'terraform',
    url: 'https://fortunethedev.hashnode.dev/terraform-for-beginners',
  },
  {
    title: 'Making Caching Efficient',
    subtitle: 'How to make the most out of caching',
    readTimeInMinutes: 3,
    image: 'caching-efficient',
    url: 'https://fortunethedev.hashnode.dev/making-caching-efficient',
  },
  {
    title: 'What Exactly Is Caching?',
    subtitle: 'Maybe you need it, maybe you don’t',
    readTimeInMinutes: 4,
    image: 'what-is-caching',
    url: 'https://fortunethedev.hashnode.dev/what-exactly-is-caching',
  },
  {
    title: 'React Best Practices, Part 2',
    subtitle: 'More habits to make you the best React dev you can be',
    readTimeInMinutes: 5,
    image: 'react-bp-2',
    url: 'https://fortunethedev.hashnode.dev/react-best-practices-2',
  },
  {
    title: 'Basics of Authentication',
    subtitle: 'What exactly is authentication?',
    readTimeInMinutes: 3,
    image: 'auth',
    url: 'https://fortunethedev.hashnode.dev/basics-of-authentication',
  },
  {
    title: 'React Best Practices',
    subtitle: 'Habits to make you the best React dev you can be',
    readTimeInMinutes: 4,
    image: 'react-bp',
    url: 'https://fortunethedev.hashnode.dev/react-best-practices',
  },
  {
    title: 'Level Up Your TS Game with Utility Types',
    subtitle: 'TypeScript’s built-in helpers, explained',
    readTimeInMinutes: 3,
    image: 'utility-types',
    url: 'https://fortunethedev.hashnode.dev/utility-types-ts',
  },
  {
    title: 'React Components: The Right Way?',
    subtitle: 'Writing more readable React components',
    readTimeInMinutes: 3,
    image: 'react-components',
    url: 'https://fortunethedev.hashnode.dev/react-components-the-right-way',
  },
];

const PUBLICATION_QUERY = `
  query PublicationPosts($host: String!, $first: Int!) {
    publication(host: $host) {
      posts(first: $first) {
        edges {
          node {
            title
            brief
            subtitle
            url
            slug
            readTimeInMinutes
            coverImage {
              url
            }
          }
        }
      }
    }
  }
`;

const REVALIDATE_SECONDS = 3600;

function slugFromUrl(url: string): string {
  try {
    const path = new URL(url).pathname.replace(/\/+$/, '');
    return path.split('/').filter(Boolean).pop() ?? '';
  } catch {
    return '';
  }
}

function resolveImage(slug: string, coverUrl?: string | null): string {
  if (Object.prototype.hasOwnProperty.call(LOCAL_THUMBS, slug)) {
    return LOCAL_THUMBS[slug];
  }
  if (coverUrl) return coverUrl;
  return '';
}

const FETCH_TIMEOUT_MS = 8_000;

function withTimeoutSignal(): AbortSignal {
  return AbortSignal.timeout(FETCH_TIMEOUT_MS);
}

function truncateSubtitle(text: string, max = 110): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= max) return cleaned;
  const cut = cleaned.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function estimateReadMinutes(htmlOrText: string): number {
  const text = htmlOrText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(1, Math.round(words / 200));
}

async function fetchFromGraphQL(first: number): Promise<WritingPost[] | null> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    const token = process.env.HASHNODE_ACCESS_TOKEN;
    if (token) headers.Authorization = token;

    const response = await fetch('https://gql.hashnode.com', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query: PUBLICATION_QUERY,
        variables: { host: HASHNODE_HOST, first },
      }),
      signal: withTimeoutSignal(),
      next: { revalidate: REVALIDATE_SECONDS, tags: ['articles'] },
      redirect: 'manual',
    });

    if (!response.ok) return null;

    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return null;

    const result = (await response.json()) as {
      data?: {
        publication?: {
          posts?: {
            edges?: Array<{
              node?: {
                title?: string;
                brief?: string | null;
                subtitle?: string | null;
                url?: string;
                slug?: string;
                readTimeInMinutes?: number;
                coverImage?: { url?: string | null } | null;
              };
            }>;
          };
        };
      };
      errors?: unknown;
    };

    if (result.errors || !result.data?.publication?.posts?.edges) return null;

    const posts = result.data.publication.posts.edges
      .map((edge) => edge.node)
      .filter((node): node is NonNullable<typeof node> => Boolean(node?.title && node?.url))
      .map((node) => {
        const slug = node.slug || slugFromUrl(node.url!);
        const subtitle = truncateSubtitle(node.subtitle || node.brief || '');
        return {
          title: node.title!,
          subtitle,
          url: node.url!,
          readTimeInMinutes: node.readTimeInMinutes || 1,
          image: resolveImage(slug, node.coverImage?.url),
        } satisfies WritingPost;
      });

    return posts.length ? posts : null;
  } catch {
    return null;
  }
}

async function fetchFromRss(limit: number): Promise<WritingPost[] | null> {
  try {
    const response = await fetch(`https://${HASHNODE_HOST}/rss.xml`, {
      headers: {
        Accept: 'application/rss+xml, application/xml, text/xml',
        'User-Agent': 'fortunealebiosu.dev-portfolio/1.0',
      },
      signal: withTimeoutSignal(),
      next: { revalidate: REVALIDATE_SECONDS, tags: ['articles'] },
    });
    if (!response.ok) return null;

    const xml = await response.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, limit);
    if (!items.length) return null;

    const posts: WritingPost[] = [];
    for (const match of items) {
      const block = match[1];
      const title = decodeXml(
        block.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/)?.[1] ??
          block.match(/<title>(.*?)<\/title>/)?.[1] ??
          ''
      ).trim();
      const url = (
        block.match(/<link>(.*?)<\/link>/)?.[1] ??
        block.match(/<guid[^>]*>(.*?)<\/guid>/)?.[1] ??
        ''
      ).trim();
      const description = decodeXml(
        block.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/)?.[1] ??
          block.match(/<description>([\s\S]*?)<\/description>/)?.[1] ??
          ''
      );
      const content =
        block.match(
          /<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/
        )?.[1] ?? description;
      const cover =
        block.match(/<enclosure[^>]*url="([^"]+)"/)?.[1] ??
        content.match(/<img[^>]+src="([^"]+)"/)?.[1] ??
        '';

      if (!title || !url) continue;
      const slug = slugFromUrl(url);
      posts.push({
        title,
        subtitle: truncateSubtitle(description.replace(/<[^>]+>/g, ' ')),
        url,
        readTimeInMinutes: estimateReadMinutes(content),
        image: resolveImage(slug, cover),
      });
    }

    return posts.length ? posts : null;
  } catch {
    return null;
  }
}

function decodeXml(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

/** Fresh Hashnode posts for the writing index. GraphQL → RSS → static fallback. */
export async function getWritingPosts(limit = 12): Promise<WritingPost[]> {
  const fromGraphql = await fetchFromGraphQL(limit);
  if (fromGraphql?.length) return fromGraphql.slice(0, limit);

  const fromRss = await fetchFromRss(limit);
  if (fromRss?.length) return fromRss.slice(0, limit);

  return FALLBACK_WRITING.slice(0, limit);
}

/** @deprecated Prefer getWritingPosts — kept for legacy admin/blog helpers. */
export async function getHashnodeArticles() {
  const posts = await getWritingPosts(10);
  return posts.map((post, index) => ({
    id: String(index),
    title: post.title,
    subtitle: post.subtitle,
    url: post.url,
    readTimeInMinutes: post.readTimeInMinutes,
    coverImage: {
      url: post.image.startsWith('http')
        ? post.image
        : post.image
          ? `/assets/writing/${post.image}.webp`
          : '/assets/og.jpg',
    },
  }));
}
