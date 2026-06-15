import Link from "next/link";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { Path } from "@/lib/models/Path";
import { IModule } from "@/lib/models/Module";
import { getCompletedModuleIds } from "@/lib/actions/progress";

const TYPE_LABELS: Record<IModule["type"], string> = {
  content: "Lesson",
  lab: "Lab",
  "competency-check": "Quiz",
};

const TYPE_COLORS: Record<IModule["type"], string> = {
  content: "bg-gray-100 text-gray-600",
  lab: "bg-green-50 text-green-700",
  "competency-check": "bg-purple-50 text-purple-700",
};

type LeanPath = { _id: Types.ObjectId; name: string; slug: string };
type LeanCourse = {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  modules: IModule[];
};

async function getCourseWithModules(pathSlug: string, courseSlug: string) {
  await connectDB();
  const path = (await Path.findOne({ slug: pathSlug }).lean()) as unknown as LeanPath | null;
  if (!path) return null;

  const course = (await Course.findOne({ slug: courseSlug, path: path._id })
    .populate<{ modules: IModule[] }>("modules")
    .lean()) as unknown as LeanCourse | null;
  if (!course) return null;

  const ordered = [...course.modules].sort((a, b) => a.order - b.order);
  return { path, course, modules: ordered };
}

export default async function CoursePage({
  params,
}: PageProps<"/training/[pathSlug]/[courseSlug]">) {
  const { pathSlug, courseSlug } = await params;
  const data = await getCourseWithModules(pathSlug, courseSlug);
  if (!data) notFound();

  const { path, course, modules } = data;
  const completedIds = await getCompletedModuleIds(path._id.toString());

  const firstIncomplete = modules.find(
    (m) => !completedIds.includes(m._id.toString())
  );
  const ctaModule = firstIncomplete ?? modules[0];

  return (
    <div>
      <div className="mb-1 text-sm text-gray-400">
        <Link href="/training" className="hover:text-gray-600">Training</Link>
        {" / "}
        <Link href={`/training/${pathSlug}`} className="hover:text-gray-600">{path.name}</Link>
        {" / "}
        <span>{course.name}</span>
      </div>

      <div className="mb-6 mt-2 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{course.name}</h1>
          <p className="mt-1 text-gray-500">{course.description}</p>
        </div>
        {ctaModule && (
          <Link
            href={`/training/${pathSlug}/${courseSlug}/${ctaModule.slug}`}
            className="shrink-0 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            {firstIncomplete ? "Continue" : "Review"}
          </Link>
        )}
      </div>

      <div className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white shadow-sm">
        {modules.map((mod) => {
          const done = completedIds.includes(mod._id.toString());
          return (
            <Link
              key={mod._id.toString()}
              href={`/training/${pathSlug}/${courseSlug}/${mod.slug}`}
              className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-gray-300">
                {done && <span className="h-3 w-3 rounded-full bg-blue-500" />}
              </span>
              <span className="flex-1 font-medium text-gray-900">{mod.name}</span>
              <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${TYPE_COLORS[mod.type]}`}
              >
                {TYPE_LABELS[mod.type]}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
