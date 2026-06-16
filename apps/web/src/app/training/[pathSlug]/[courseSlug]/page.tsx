import Link from "next/link";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { Path } from "@/lib/models/Path";
import { IModule } from "@/lib/models/Module";
import { getCompletedModuleIds } from "@/lib/data/progress";
import { Badge } from "@/components/ui";

const TYPE_LABELS: Record<IModule["type"], string> = {
  content: "Lesson",
  lab: "Lab",
  "competency-check": "Quiz",
};

type BadgeVariant = "muted" | "success" | "accent";
const TYPE_VARIANTS: Record<IModule["type"], BadgeVariant> = {
  content: "muted",
  lab: "success",
  "competency-check": "accent",
};

type LeanPath = { _id: Types.ObjectId; name: string; slug: string };
type ModuleListing = Pick<IModule, "_id" | "name" | "slug" | "type" | "order">;
type LeanCourse = {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  modules: ModuleListing[];
};

export default async function CoursePage({
  params,
}: PageProps<"/training/[pathSlug]/[courseSlug]">) {
  const { pathSlug, courseSlug } = await params;

  await connectDB();
  const path = (await Path.findOne({ slug: pathSlug }).lean()) as unknown as LeanPath | null;
  if (!path) notFound();

  const [course, completedIds] = await Promise.all([
    Course.findOne({ slug: courseSlug, path: path._id })
      .populate<{ modules: ModuleListing[] }>("modules", "name slug type order _id")
      .lean() as Promise<LeanCourse | null>,
    getCompletedModuleIds(path._id.toString()),
  ]);
  if (!course) notFound();

  const modules = [...course.modules].sort((a, b) => a.order - b.order);

  const firstIncomplete = modules.find(
    (m) => !completedIds.includes(m._id.toString())
  );
  const ctaModule = firstIncomplete ?? modules[0];

  return (
    <div>
      <div className="mb-1 text-sm text-foreground/40">
        <Link href="/training" className="hover:text-foreground/70">Training</Link>
        {" / "}
        <Link href={`/training/${pathSlug}`} className="hover:text-foreground/70">{path.name}</Link>
        {" / "}
        <span>{course.name}</span>
      </div>

      <div className="mb-6 mt-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{course.name}</h1>
          <p className="mt-1 text-foreground/60">{course.description}</p>
        </div>
        {ctaModule && (
          <Link
            href={`/training/${pathSlug}/${courseSlug}/${ctaModule.slug}`}
            className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            {firstIncomplete ? "Continue" : "Review"}
          </Link>
        )}
      </div>

      <div className="divide-y divide-surface rounded-lg border border-surface bg-background shadow-sm">
        {modules.map((mod) => {
          const done = completedIds.includes(mod._id.toString());
          return (
            <Link
              key={mod._id.toString()}
              href={`/training/${pathSlug}/${courseSlug}/${mod.slug}`}
              className="flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-surface motion-reduce:transition-none"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-surface">
                {done && <span className="h-3 w-3 rounded-full bg-accent" />}
              </span>
              <span className="flex-1 font-medium text-foreground">{mod.name}</span>
              <Badge variant={TYPE_VARIANTS[mod.type]}>
                {TYPE_LABELS[mod.type]}
              </Badge>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
