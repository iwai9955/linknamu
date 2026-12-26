import type { LinkItem } from "@/data/profile";

export function LinkCard({ id, title }: Pick<LinkItem, "id" | "title">) {
  return (
    // 프리페치로 클릭 수가 부풀지 않도록 next/link 대신 <a>를 사용합니다.
    <a
      href={`/go/${id}`}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-6 py-4 text-center font-medium shadow-glass backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-glass-hover motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {title}
    </a>
  );
}
