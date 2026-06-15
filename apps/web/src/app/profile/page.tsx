import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth, signOut } from "@/auth";
import { connectDB } from "@/lib/db";
import { Progress } from "@/lib/models/Progress";
import { Course } from "@/lib/models/Course";
import { Badge } from "@/components/ui";
import { Button } from "@/components/ui";

export const metadata = { title: "Profile | Learn" };

async function getInProgressCourses(userId: string) {
  await connectDB();
  const records = await Progress.find({ userId }).select("courseId moduleId").lean();
  if (records.length === 0) return [];

  const courseIds = [...new Set(records.map((r) => r.courseId.toString()))];
  const completedByCourse: Record<string, number> = {};
  for (const r of records) {
    const cid = r.courseId.toString();
    completedByCourse[cid] = (completedByCourse[cid] ?? 0) + 1;
  }

  const courses = await Course.find({ _id: { $in: courseIds } })
    .populate("path", "slug name")
    .lean();

  return courses.map((c) => ({
    id: c._id.toString(),
    name: c.name,
    slug: c.slug,
    totalModules: c.modules.length,
    completedModules: completedByCourse[c._id.toString()] ?? 0,
    path: c.path as { slug: string; name: string },
  }));
}

export default async function ProfilePage() {
  const session = await auth();
  if (!session) redirect("/api/auth/signin?callbackUrl=/profile");

  const { user } = session;
  const inProgress = await getInProgressCourses(user.entraId ?? "");

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 flex items-center gap-5">
        {user.image ? (
          <Image
            src={user.image}
            alt={user.name ?? "User avatar"}
            width={64}
            height={64}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-semibold text-white">
            {(user.name ?? user.email ?? "?")[0].toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{user.name}</h1>
          <p className="text-sm text-foreground/60">{user.email}</p>
          {user.role && (
            <Badge variant={user.role === "admin" ? "accent" : "muted"} className="mt-1 capitalize">
              {user.role}
            </Badge>
          )}
        </div>
        <form action={handleSignOut} className="ml-auto">
          <Button type="submit" variant="secondary" size="sm">Sign out</Button>
        </form>
      </div>

      {inProgress.length > 0 && (
        <div>
          <h2 className="mb-3 text-base font-semibold text-foreground">In progress</h2>
          <div className="space-y-3">
            {inProgress.map((c) => {
              const pct = c.totalModules > 0
                ? Math.round((c.completedModules / c.totalModules) * 100)
                : 0;
              return (
                <Link
                  key={c.id}
                  href={`/training/${c.path.slug}/${c.slug}`}
                  className="flex flex-col gap-2 rounded-lg border border-surface bg-background px-5 py-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{c.name}</span>
                    <span className="text-sm text-foreground/50">
                      {c.completedModules}/{c.totalModules} modules
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {inProgress.length === 0 && (
        <div className="rounded-lg border border-surface bg-background p-8 text-center">
          <p className="text-foreground/60">No courses in progress yet.</p>
          <Link href="/training" className="mt-3 inline-block text-sm text-accent hover:underline">
            Browse Training
          </Link>
        </div>
      )}
    </div>
  );
}
