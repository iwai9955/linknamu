"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import { LinkCard } from "./LinkCard";

export function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const response = await fetch("/api/clicks", { signal: controller.signal });
        if (response.ok) setCounts(await response.json());
      } catch {
        // 불러오지 못하면 지금 표시 중인 값을 그대로 둡니다.
      }
    }

    // 링크는 새 탭에서 열리므로, 이 탭으로 돌아왔을 때 늘어난 값을 다시 가져옵니다.
    function handleVisibilityChange() {
      if (document.visibilityState === "visible") loadCounts();
    }

    loadCounts();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <ul className="flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard id={link.id} title={link.title} count={counts[link.id] ?? 0} />
        </li>
      ))}
    </ul>
  );
}
