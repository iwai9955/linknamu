import { MongoClient } from "mongodb";

// 개발 중 핫 리로드나 서버리스 재사용 시 연결이 계속 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export function getMongoClient(): MongoClient | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient;
}
