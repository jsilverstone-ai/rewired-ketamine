import { blogPostEsMetadata } from "@/data/blog-posts-es";

export const metadata = blogPostEsMetadata("holiday-travel-and-depression");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
