'use client';

import type { WritingPost } from '@/utils/hashnode';

function padNum(i: number) {
  return String(i + 1).padStart(2, '0');
}

function thumbSrc(image: string) {
  if (!image) return '';
  if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) {
    return image;
  }
  return `/assets/writing/${image}.webp`;
}

export default function WritingList({ posts }: { posts: WritingPost[] }) {
  return (
    <ol className="index" role="list" id="writing-list">
      {posts.map((post, i) => {
        const n = padNum(i);
        const src = thumbSrc(post.image);
        return (
          <li className="reveal" key={post.url}>
            <a href={post.url}>
              <span className={`thumb${src ? '' : ' thumb-fallback'}`} data-n={n}>
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    width={480}
                    height={300}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const img = e.currentTarget;
                      const wrap = img.parentElement;
                      wrap?.classList.add('thumb-fallback');
                      img.remove();
                    }}
                  />
                ) : null}
                <span className="thumb-n mono">{n}</span>
              </span>
              <span className="t">
                {post.title}
                <span className="d">{post.subtitle}</span>
              </span>
              <span className="r">
                {`${post.readTimeInMinutes} min `}
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
