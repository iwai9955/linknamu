import type { LinkItem } from "@/data/profile";

type LinkCardProps = Pick<LinkItem, "id" | "title"> & { count: number };

export function LinkCard({ id, title, count }: LinkCardProps) {
  return (
    // 프리페치로 클릭 수가 부풀지 않도록 next/link 대신 <a>를 사용합니다.
    <a
      href={`/go/${id}`}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-6 py-4 text-center font-medium shadow-glass backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-glass-hover motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="col-start-2">{title}</span>
      <span className="justify-self-end text-xs whitespace-nowrap text-muted tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
