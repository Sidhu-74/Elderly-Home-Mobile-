import Image from "next/image";

import type { BlogPost } from "@/content/site";

/** Editorial blog card. The whole card is one link; the thumbnail repeats the title, so its alt is empty. */
export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex w-full flex-col">
      <div className="relative aspect-[847/444] overflow-hidden rounded-card bg-brand-900">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 640px) 80vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 type-caption text-muted">
        <span>{post.category}</span>
        <time dateTime={post.date}>{post.dateLabel}</time>
      </div>
      <h3 className="mt-2 type-h5 text-ink">
        <a
          href={post.href}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 after:rounded-card group-hover:text-brand-700 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-700"
        >
          {post.title}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </h3>
      <p className="mt-1 type-caption text-muted">{post.readTime}</p>
    </article>
  );
}
