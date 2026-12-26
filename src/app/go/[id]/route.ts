import { after } from "next/server";
import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function GET(_request: Request, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = links.find((item) => item.id === id);

  if (!link) {
    return new Response("존재하지 않는 링크입니다.", { status: 404 });
  }

  // 응답을 보낸 뒤 기록해 이동이 느려지지 않게 합니다.
  after(() => recordClick(link.id));

  return new Response(null, {
    status: 307,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
