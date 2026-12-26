import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";

/** 모든 링크의 현재 클릭 수를 { [링크 id]: 횟수 } 형태로 반환합니다. */
export async function GET() {
  // 빌드 시점의 값으로 고정되지 않도록 요청마다 조회합니다.
  await connection();

  try {
    return Response.json(await getClickCounts(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 503 });
  }
}
