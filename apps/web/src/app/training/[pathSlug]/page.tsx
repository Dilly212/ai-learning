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

async function getPathWithCourses(slug: string) {
  await connectDB();
  const path = (await Path.findOne({ slug }).lean()) as unknown as LeanPath | null;
  if (!path) return null;

  const courses = (await Course.find({ _id: { $in: path.courses } })
    .populate("modules", "_id")
    .lean()) as unknown as LeanCourse[];

  const courseMap = new Map(courses.map((c: LeanCourse) => [c._id.toString(), c]));
  const ordered = path.courses
    .map((id: Types.ObjectId) => courseMap.get(id.toString()))
    .filter((c): c is LeanCourse => c != null);

  return { path, courses: ordered };
}

export default async function PathPage({ params }: PageProps<"/training/[pathSlug]">) {
  const { pathSlug } = await params;
  const data = await getPathWithCourses(pathSlug);
  if (!data) notFound();

  const { path, courses } = data;
  const jar = await cookies();
  const userId = getUserId(jar);
  const completedIds = userId ? await getCompletedModuleIds(path._id.toString()) : [];

  return (
    <div>
      <div className="mb-1 text-sm text-gray-400">
        <Link href="/training" className="hover:text-gray-600">Training</Link>
        {" / "}
        <span>{path.name}</span>
      </div>

      <div className="mb-6 mt-2">
        <h1 className="text-2xl font-semibold text-gray-900">{path.name}</h1>
        <p className="mt-1 text-gray-500">{path.description}</p>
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
              className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium text-gray-900">{course.name}</h2>
                  <p className="mt-1 text-sm text-gray-500">{course.description}</p>
                </div>
                <span className="shrink-0 text-sm font-medium text-gray-400">
                  {completedCount}/{total}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all"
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
