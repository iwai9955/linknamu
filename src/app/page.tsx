import { LinkList } from "@/components/LinkList";
import { Profile } from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center sm:justify-center">
      <div className="flex w-full max-w-md flex-col items-center gap-12 px-7 py-16 sm:gap-14 sm:px-6 sm:py-20">
        <Profile {...profile} />
        <LinkList links={links} />
      </div>
    </main>
  );
}
