import { LinkList } from "@/components/LinkList";
import { Profile } from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    // 모바일에서는 화면 전체를, 넓은 화면에서는 와이어프레임의 둥근 프레임을 사용합니다.
    <main className="flex flex-1 flex-col sm:items-center sm:justify-center sm:p-8">
      <div className="flex w-full flex-1 flex-col items-center gap-12 px-8 py-14 sm:min-h-[44rem] sm:max-w-md sm:flex-none sm:rounded-[2rem] sm:border sm:border-border sm:px-14">
        <Profile {...profile} />
        <LinkList links={links} />
      </div>
    </main>
  );
}
