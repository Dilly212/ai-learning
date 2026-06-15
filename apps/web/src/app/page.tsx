import Link from "next/link";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Progress } from "@/lib/models/Progress";
import { Course } from "@/lib/models/Course";
import { getUserId } from "@/lib/user";
import { HiDocument, HiAcademicCap } from "@/lib/icons";
import type { IconType } from "react-icons";

const cards: { href: string; title: string; description: string; Icon: IconType }[] = [
  {
    href: "/documentation",
    title: "Documentation",
    description: "Browse reference material, guides, and internal knowledge base articles.",
    Icon: HiDocument,
  },
  {
    href: "/training",
    title: "Training",
    description: "Work through structured courses and modules to build new skills.",
    Icon: HiAcademicCap,
  },
];

async function getInProgressCourses(userId: string) {
  await connectDB();

  const records = await Progress.find({ userId })
    .select("courseId moduleId")
    .lean();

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

export default async function HomePage() {
  const jar = await cookies();
  const userId = getUserId(jar);
  const inProgress = await getInProgressCourses(userId);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-foreground">Welcome to Learn</h1>
        <p className="mt-1 text-foreground/60">
          Your internal hub for education, documentation, and training.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map(({ href, title, description, Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex gap-4 rounded-lg border border-surface bg-background p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="font-medium text-foreground">{title}</h2>
              <p className="mt-1 text-sm text-foreground/60">{description}</p>
            </div>
          </Link>
        ))}
      </div>

      {inProgress.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-base font-semibold text-foreground">Continue learning</h2>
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
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
