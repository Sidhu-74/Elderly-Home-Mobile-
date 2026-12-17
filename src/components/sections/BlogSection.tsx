import { ArrowUpRight } from "lucide-react";

import { BlogCard } from "@/components/ui/BlogCard";
import { ButtonLink } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogIndexHref, blogPosts } from "@/content/site";

export function BlogSection() {
  return (
    <section id="blogs" aria-labelledby="blogs-heading" tabIndex={-1} className="pb-16 focus:outline-none">
      <SectionHeading
        id="blogs-heading"
        eyebrow="Latest Update"
        title="Our latest blog post."
        className="container-x"
      />
      <Carousel label="Latest blog posts" className="mt-8" slideClassName="basis-[84%] max-w-[22rem]" gapClassName="gap-4">
        {blogPosts.map((post) => (
          <BlogCard key={post.href} post={post} />
        ))}
      </Carousel>
      <div className="container-x mt-8">
        <ButtonLink href={blogIndexHref} external variant="secondary" className="w-full">
          View All Blogs
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>
    </section>
  );
}
