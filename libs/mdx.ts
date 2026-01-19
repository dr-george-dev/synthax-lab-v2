import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// 1. Define where the files are hiding
const contentDirectory = path.join(process.cwd(), 'content');

// 2. Define the shape of our data (TypeScript is happy now)
export type Post = {
  slug: string;
  frontmatter: {
    title: string;
    date: string;
    description: string;
  };
  content: string;
};

// 3. Function to get ALL posts
export function getPosts(): Post[] {
  // Get file names (e.g., ['hello-world.mdx'])
  const fileNames = fs.readdirSync(contentDirectory);

  const posts = fileNames.map((fileName) => {
    // Remove ".mdx" from name to get the slug
    const slug = fileName.replace(/\.mdx$/, '');

    // Read the file content
    const fullPath = path.join(contentDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Parse the metadata section (top of file) vs the content
    const { data, content } = matter(fileContents);

    return {
      slug,
      frontmatter: data as Post['frontmatter'],
      content,
    };
  });

  // Sort posts by date (newest first)
  return posts.sort((a, b) => 
    new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}