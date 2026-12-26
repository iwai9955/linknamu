import type { MongoClient } from "mongodb";
import { getMongoClient } from "./mongodb";

type ClickDoc = {
  _id: string;
  count: number;
  lastClickedAt: Date;
};

function clicksCollection(client: MongoClient) {
  return client
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDoc>("clicks");
}

/** 모든 링크의 클릭 수를 한 번의 쿼리로 가져옵니다. 아직 기록이 없는 링크는 빠져 있습니다. */
export async function getClickCounts(): Promise<Record<string, number>> {
  const client = getMongoClient();
  if (!client) throw new Error("MONGODB_URI가 설정되지 않았습니다.");

  const docs = await clicksCollection(client).find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 링크 클릭 수를 1 늘립니다. 실패해도 방문자의 이동을 막지 않도록 로그만 남깁니다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    const client = getMongoClient();
    if (!client) {
      console.warn("MONGODB_URI가 없어 클릭 수를 기록하지 않았습니다.");
      return;
    }

    await clicksCollection(client).updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
  }
}
