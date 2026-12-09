import type { Metadata } from "next";

import ArchiveHeader from "@/components/archives/ArchiveHeader";
import ArchiveExplorer from "@/components/archives/ArchiveExplorer";

import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Archives | My World",
  description:
    "Explore an independent knowledge database covering technology, computing, science, artificial intelligence and the digital universe.",
};

export default function ArticlesPage() {
  return (
    <section className='mx-auto w-full max-w-400 px-5 py-6 lg:px-10 lg:py-8'>
      <ArchiveHeader />

      <ArchiveExplorer articles={articles} />
    </section>
  );
}
