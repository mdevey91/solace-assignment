import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL not set, using mock data");
    return Response.json({ data: advocateData });
  }
  
  const data = await db.select().from(advocates);
  return Response.json({ data });
}
