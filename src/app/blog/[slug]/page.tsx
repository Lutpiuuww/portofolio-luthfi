import { blogPosts } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  
  return {
    title: post.title + " | Luthfi Fadil Blog",
    description: post.excerpt,
  };
}

// Simple markdown renderer for the basic markdown used in data.ts
function renderMarkdown(content: string) {
  const blocks = content.split('\\n\\n');
  return blocks.map((block, index) => {
    if (block.startsWith('## ')) {
      return (
        <h2 key={index} className="text-2xl font-bold text-cyprus dark:text-tiffany mt-8 mb-4">
          {block.replace('## ', '')}
        </h2>
      );
    } else if (block.startsWith('```')) {
      const code = block.replace(/```[a-z]*\\n/, '').replace(/\\n```$/, '');
      return (
        <pre key={index} className="bg-darkgray text-sand p-4 rounded-xl overflow-x-auto my-4 text-sm font-mono border border-darkgray/20">
          <code>{code}</code>
        </pre>
      );
    } else if (block.startsWith('- ')) {
      const items = block.split('\\n').map(item => item.replace('- ', ''));
      return (
        <ul key={index} className="list-disc pl-5 my-4 space-y-2 text-darkgray/80 dark:text-sand/80">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    } else {
      return (
        <p key={index} className="mb-4 text-darkgray/80 dark:text-sand/80 leading-relaxed">
          {block}
        </p>
      );
    }
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  const post = blogPosts[postIndex];

  if (!post) {
    notFound();
  }

  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="mb-12">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-darkgray/60 hover:text-cyprus dark:text-sand/60 dark:hover:text-tiffany transition-colors font-medium text-sm"
        >
          <ArrowLeft size={16} />
          Back to all articles
        </Link>
      </div>

      <article className="p-8 md:p-12 rounded-3xl bg-white/40 dark:bg-darkgray/10 backdrop-blur-xl border border-darkgray/10 shadow-sm">
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-darkgray/60 dark:text-sand/60 mb-6">
            <span className="px-3 py-1 rounded-full bg-tiffany/20 text-tiffany">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {post.readTime}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-darkgray dark:text-sand mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="w-full h-[300px] md:h-[400px] rounded-2xl bg-gradient-to-br from-cyprus/80 to-darkgray overflow-hidden mb-12 shadow-lg flex items-center justify-center">
            <span className="text-white/30 text-xl font-medium tracking-widest uppercase">Cover Image</span>
          </div>
        </header>

        <div className="text-lg">
          {renderMarkdown(post.content)}
        </div>

        <div className="mt-16 pt-8 border-t border-darkgray/10">
          <div className="flex flex-wrap gap-2 mb-12">
            <span className="text-sm font-semibold mr-2 flex items-center text-darkgray dark:text-sand">Tags:</span>
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-darkgray/5 dark:bg-white/5 text-darkgray/80 dark:text-sand/80">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevPost ? (
              <Link 
                href={"/blog/" + prevPost.slug}
                className="flex-1 w-full p-4 rounded-2xl bg-white/50 dark:bg-darkgray/20 hover:bg-white dark:hover:bg-darkgray/30 transition-all border border-darkgray/10 group flex flex-col items-start"
              >
                <span className="text-xs text-darkgray/50 dark:text-sand/50 mb-1">Previous Article</span>
                <span className="font-semibold text-darkgray group-hover:text-cyprus dark:text-sand dark:group-hover:text-tiffany line-clamp-1">
                  {prevPost.title}
                </span>
              </Link>
            ) : <div className="flex-1 w-full" />}
            
            {nextPost ? (
              <Link 
                href={"/blog/" + nextPost.slug}
                className="flex-1 w-full p-4 rounded-2xl bg-white/50 dark:bg-darkgray/20 hover:bg-white dark:hover:bg-darkgray/30 transition-all border border-darkgray/10 group flex flex-col items-end text-right"
              >
                <span className="text-xs text-darkgray/50 dark:text-sand/50 mb-1">Next Article</span>
                <span className="font-semibold text-darkgray group-hover:text-cyprus dark:text-sand dark:group-hover:text-tiffany line-clamp-1">
                  {nextPost.title}
                </span>
              </Link>
            ) : <div className="flex-1 w-full" />}
          </div>
        </div>
      </article>
    </main>
  );
}
