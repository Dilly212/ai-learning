"use server";

import { connectDB } from "@/lib/db";
import { Progress } from "@/lib/models/Progress";
import { getEffectiveUserId } from "@/lib/auth/session";

export async function markModuleComplete(
  moduleId: string,
  courseId: string,
  pathId: string
) {
  const userId = await getEffectiveUserId();
  if (!userId) return;

  await connectDB();

  await Progress.updateOne(
    { userId, moduleId },
    { $setOnInsert: { userId, moduleId, courseId, pathId, completedAt: new Date() } },
    { upsert: true }
  );
}
