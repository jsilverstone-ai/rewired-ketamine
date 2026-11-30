import { blogPostEsMetadata } from "@/data/blog-posts-es";

export const metadata = blogPostEsMetadata("tms-vs-spravato-vs-iv-ketamine");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
