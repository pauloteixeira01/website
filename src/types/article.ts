export type Article = {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly category: string;
  readonly tags: readonly string[];
  readonly excerpt: string;
  readonly date: string;
  readonly readingTime: string;
  readonly image: string;
};
