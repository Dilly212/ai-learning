"use server";

import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Progress } from "@/lib/models/Progress";
import { getUserId, USER_COOKIE } from "@/lib/user";

export async function markModuleComplete(
  moduleId: string,
  courseId: string,
  pathId: string
) {
  const jar = await cookies();

  let userId = jar.get(USER_COOKIE)?.value;
  if (!userId) {
    const { randomUUID } = await import("crypto");
    userId = randomUUID();
    jar.set(USER_COOKIE, userId, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  }

  await connectDB();

  await Progress.updateOne(
    { userId, moduleId },
    { $setOnInsert: { userId, moduleId, courseId, pathId, completedAt: new Date() } },
    { upsert: true }
  );
}

export async function getCompletedModuleIds(pathId?: string): Promise<string[]> {
  const jar = await cookies();
  const userId = getUserId(jar);
  if (!userId) return [];

  await connectDB();

  const filter: Record<string, string> = { userId };
  if (pathId) filter.pathId = pathId;

  const records = await Progress.find(filter).select("moduleId").lean();
  return records.map((r) => r.moduleId.toString());
}
