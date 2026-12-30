import { blogArticles1 } from "./blogArticles1";
import { blogArticles2 } from "./blogArticles2";

function countWords(text) {
  const cleaned = String(text || "").trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function computeReadTime(post) {
  let words = countWords(post.title) + countWords(post.introduction) + countWords(post.conclusion);
  for (const section of post.sections || []) {
    if (section.text) {
      words += countWords(section.text);
    }
    if (Array.isArray(section.items)) {
      for (const item of section.items) {
        words += countWords(item);
      }
    }
  }
  const minutes = Math.max(1, Math.ceil(words / 200));
  return {
    wordCount: words,
    readTime: `${minutes} min read`
  };
}

export const blogPosts = [...blogArticles1, ...blogArticles2].map((post) => {
  const { wordCount, readTime } = computeReadTime(post);
  return {
    ...post,
    wordCount,
    readTime
  };
});
