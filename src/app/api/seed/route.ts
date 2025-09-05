import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function POST() {
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL not set, cannot seed database");
    return Response.json({ error: "DATABASE_URL is not configured" }, { status: 500 });
  }
  const records = await db.insert(advocates).values(advocateData).returning();

  return Response.json({ advocates: records });
}
