import type { Article } from "@/types/article";

export const articles: readonly Article[] = [
  {
    id: "ARC-001",
    title:
      "How to format a USB Drive using the terminal on Debian, Ubuntu, or derivatives",
    slug: "format-usb-drive-using-terminal-debian-ubuntu",
    category: "Tips to daily tasks",
    tags: [
      "pendrive",
      "usb-drive",
      "flash-drive",
      "format-usb",
      "linux-terminal",
    ],
    excerpt:
      "A practical guide on how to safely format a USB flash drive using the terminal on Ubuntu, Debian, and derivatives.",
    date: "2025-12-05",
    readingTime: "6 min",
    image: "/img/pendrive.svg",
  },
  {
    id: "ARC-002",
    title: "What is a computer?",
    slug: "what-is-a-computer",
    category: "Hardware",
    tags: [
      "computer",
      "computer-science",
      "computer-engineering",
      "data-processor",
    ],
    excerpt:
      "A concise explanation of the principles that define a computer — from information processing and algorithms to the logic that powers modern digital systems.",
    date: "2025-12-10",
    readingTime: "20 min",
    image: "/img/computers.svg",
  },
  {
    id: "ARC-003",
    title: "Programming Logic: Teaching Computers to Solve Problems.",
    slug: "programming-logic",
    category: "Computer Science",
    tags: [
      "programming",
      "programming-logic",
      "algorithms",
      "problem-solving",
      "computer-science",
    ],
    excerpt:
      "Learn what programming logic really is, why it matters more than any programming language, and how algorithms allow computers to solve problems step by step.",
    date: "2026-07-04",
    readingTime: "12 min",
    image: "/img/logic.png",
  },
];

export const articleCategories = [
  ...new Set(articles.map((article) => article.category)),
].sort();

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByNewest(): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getAdjacentArticles(slug: string): {
  previous: Article | undefined;
  next: Article | undefined;
} {
  const sortedArticles = [...articles].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  const index = sortedArticles.findIndex((article) => article.slug === slug);

  if (index === -1) {
    return {
      previous: undefined,
      next: undefined,
    };
  }

  return {
    previous: sortedArticles[index - 1],
    next: sortedArticles[index + 1],
  };
}

export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const currentArticle = getArticleBySlug(slug);

  if (!currentArticle) {
    return [];
  }

  return articles
    .filter((article) => article.slug !== slug)
    .map((article) => {
      const sharedTags = article.tags.filter((tag) =>
        currentArticle.tags.includes(tag),
      ).length;

      const categoryScore =
        article.category === currentArticle.category ? 3 : 0;

      return {
        article,
        score: sharedTags + categoryScore,
      };
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || b.article.date.localeCompare(a.article.date),
    )
    .slice(0, limit)
    .map((item) => item.article);
}
