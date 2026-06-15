import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Path } from "@/lib/models/Path";
import { Course } from "@/lib/models/Course";
import { getCompletedModuleIds } from "@/lib/actions/progress";
import { getUserId } from "@/lib/user";

export async function generateMetadata({ params }: PageProps<"/training/[pathSlug]">) {
  const { pathSlug } = await params;
  return { title: `${pathSlug} | Learn` };
}

type LeanPath = {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  courses: Types.ObjectId[];
};

type LeanCourse = {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  modules: { _id: Types.ObjectId }[];
};

async function getPath(slug: string) {
  await connectDB();
  return Path.findOne({ slug }).lean() as Promise<LeanPath | null>;
}

async function getOrderedCourses(path: LeanPath) {
  const courses = (await Course.find({ _id: { $in: path.courses } })
    .populate("modules", "_id")
    .lean()) as unknown as LeanCourse[];

  const courseMap = new Map(courses.map((c) => [c._id.toString(), c]));
  return path.courses
    .map((id) => courseMap.get(id.toString()))
    .filter((c): c is LeanCourse => c != null);
}

export default async function PathPage({ params }: PageProps<"/training/[pathSlug]">) {
  const { pathSlug } = await params;
  const path = await getPath(pathSlug);
  if (!path) notFound();

  const jar = await cookies();
  const userId = getUserId(jar);

  const [courses, completedIds] = await Promise.all([
    getOrderedCourses(path),
    userId ? getCompletedModuleIds(path._id.toString()) : Promise.resolve([]),
  ]);

  return (
    <div>
      <div className="mb-1 text-sm text-foreground/40">
        <Link href="/training" className="hover:text-foreground/70">Training</Link>
        {" / "}
        <span>{path.name}</span>
      </div>

      <div className="mb-6 mt-2">
        <h1 className="text-2xl font-semibold text-foreground">{path.name}</h1>
        <p className="mt-1 text-foreground/60">{path.description}</p>
      </div>

      <div className="space-y-4">
        {courses.map((course) => {
          const moduleIds = course.modules.map((m) => m._id.toString());
          const completedCount = moduleIds.filter((id) => completedIds.includes(id)).length;
          const total = moduleIds.length;
          const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

          return (
            <Link
              key={course._id.toString()}
              href={`/training/${pathSlug}/${course.slug}`}
              className="flex flex-col gap-3 rounded-lg border border-surface bg-background p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium text-foreground">{course.name}</h2>
                  <p className="mt-1 text-sm text-foreground/60">{course.description}</p>
                </div>
                <span className="shrink-0 text-sm font-medium text-foreground/40">
                  {completedCount}/{total}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
