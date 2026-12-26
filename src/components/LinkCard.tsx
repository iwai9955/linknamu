import type { LinkItem } from "@/data/profile";

export function LinkCard({ id, title }: Pick<LinkItem, "id" | "title">) {
  return (
    // 프리페치로 클릭 수가 부풀지 않도록 next/link 대신 <a>를 사용합니다.
    <a
      href={`/go/${id}`}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-border bg-card px-5 py-3 text-center font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {title}
    </a>
  );
}
