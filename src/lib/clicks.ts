import { getMongoClient } from "./mongodb";

type ClickDoc = {
  _id: string;
  count: number;
  lastClickedAt: Date;
};

/** 링크 클릭 수를 1 늘립니다. 실패해도 방문자의 이동을 막지 않도록 로그만 남깁니다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    const client = getMongoClient();
    if (!client) {
      console.warn("MONGODB_URI가 없어 클릭 수를 기록하지 않았습니다.");
      return;
    }

    await client
      .db(process.env.MONGODB_DB || "linknamu")
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
  }
}
