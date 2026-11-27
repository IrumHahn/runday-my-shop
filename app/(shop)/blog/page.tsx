import { BlogCard, BlogCards } from "../../../components/blog";
import { listPublishedPosts } from "../../../lib/blog";
import { magazineName } from "../../../lib/magazine.mjs";
import { blogDescription, mainPageMetadata } from "../../../lib/seo";

export const metadata = mainPageMetadata("/blog");

export default async function BlogPage() {
  const [latest, ...earlier] = await listPublishedPosts();
  return <>
    <header className="sec yellow blog-masthead">
      <h1>{magazineName}</h1>
      <p className="section-lead">{blogDescription}</p>
    </header>
    <section className="sec blog-index" aria-label="발행한 글">
      {latest ? <BlogCard post={latest} featured /> : <p className="card">아직 발행된 글이 없어요.</p>}
      {earlier.length > 0 && <div className="blog-earlier">
        <h2>이전 글</h2>
        <BlogCards posts={earlier} />
      </div>}
    </section>
  </>;
}
