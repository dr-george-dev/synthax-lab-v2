import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// 1. Helper to find the specific post file
function getPost(slug: string) {
  const contentDirectory = path.join(process.cwd(), 'content');
  const fullPath = path.join(contentDirectory, `${slug}.mdx`);
  
  try {
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    return { frontmatter: data, content };
  } catch (error) {
    return null;
  }
}

// 2. This function tells Next.js which pages to build ahead of time
export async function generateStaticParams() {
  const files = fs.readdirSync(path.join(process.cwd(), 'content'));
  return files.map((filename) => ({
    slug: filename.replace('.mdx', ''),
  }));
}

// 3. The Page Component
export default async function BlogPost({ params }: { params: { slug: string } }) {
  // Await the params (Next.js 15 requirement)
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen flex flex-col items-center p-8 sm:p-24">
      
      {/* Back Button */}
      <div className="w-full max-w-3xl mb-8">
        <Link href="/" className="text-[var(--neon-primary)] hover:underline font-mono text-sm">
          &lt;- RETURN TO LAB
        </Link>
      </div>

      {/* Header */}
      <div className="w-full max-w-3xl border-b border-gray-800 pb-8 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          {post.frontmatter.title}
        </h1>
        <p className="text-gray-400 font-mono text-sm">
          LOG DATE: <span className="text-[var(--neon-secondary)]">{post.frontmatter.date}</span>
        </p>
      </div>

      {/* The Article Content */}
      <div className="w-full max-w-3xl prose prose-invert prose-p:text-gray-300 prose-headings:text-white prose-a:text-[var(--neon-primary)]">
        <MDXRemote source={post.content} />
      </div>
      
    </article>
  );
}