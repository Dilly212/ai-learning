import { cache } from "react";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Progress } from "@/lib/models/Progress";
import { getUserId } from "@/lib/user";

// Memoized per render pass — identical calls within one request hit the DB once.
export const getCompletedModuleIds = cache(async (pathId?: string): Promise<string[]> => {
  const jar = await cookies();
  const userId = getUserId(jar);
  if (!userId) return [];

  await connectDB();

  const filter: Record<string, string> = { userId };
  if (pathId) filter.pathId = pathId;

  const records = await Progress.find(filter).select("moduleId").lean();
  return records.map((r) => r.moduleId.toString());
});
