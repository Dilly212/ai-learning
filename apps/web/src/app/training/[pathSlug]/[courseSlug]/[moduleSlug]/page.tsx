import Link from "next/link";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { Path } from "@/lib/models/Path";
import { IModule } from "@/lib/models/Module";
import { getCompletedModuleIds, markModuleComplete } from "@/lib/actions/progress";
import ModuleViewer from "@/components/ModuleViewer";

type LeanPath = { _id: Types.ObjectId; name: string; slug: string };
type LeanCourse = { _id: Types.ObjectId; name: string; slug: string; modules: IModule[] };

async function getData(pathSlug: string, courseSlug: string, moduleSlug: string) {
  await connectDB();
  const path = (await Path.findOne({ slug: pathSlug }).lean()) as unknown as LeanPath | null;
  if (!path) return null;

  const course = (await Course.findOne({ slug: courseSlug, path: path._id })
    .populate<{ modules: IModule[] }>("modules")
    .lean()) as unknown as LeanCourse | null;
  if (!course) return null;

  const modules = [...course.modules].sort((a, b) => a.order - b.order);
  const currentIndex = modules.findIndex((m) => m.slug === moduleSlug);
  if (currentIndex === -1) return null;

  return {
    path,
    course,
    mod: modules[currentIndex],
    prev: modules[currentIndex - 1] ?? null,
    next: modules[currentIndex + 1] ?? null,
  };
}

export default async function ModulePage({
  params,
}: PageProps<"/training/[pathSlug]/[courseSlug]/[moduleSlug]">) {
  const { pathSlug, courseSlug, moduleSlug } = await params;
  const data = await getData(pathSlug, courseSlug, moduleSlug);
  if (!data) notFound();

  const { path, course, mod, prev, next } = data;
  const completedIds = await getCompletedModuleIds(path._id.toString());
  const isCompleted = completedIds.includes(mod._id.toString());

  async function complete() {
    "use server";
    await markModuleComplete(
      mod._id.toString(),
      course._id.toString(),
      path._id.toString()
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 text-sm text-gray-400">
        <Link href="/training" className="hover:text-gray-600">Training</Link>
        {" / "}
        <Link href={`/training/${pathSlug}`} className="hover:text-gray-600">{path.name}</Link>
        {" / "}
        <Link href={`/training/${pathSlug}/${courseSlug}`} className="hover:text-gray-600">{course.name}</Link>
        {" / "}
        <span>{mod.name}</span>
      </div>

      <ModuleViewer
        mod={{
          _id: mod._id.toString(),
          name: mod.name,
          type: mod.type,
          content: mod.content,
          questions: mod.questions,
        }}
        isCompleted={isCompleted}
        completeAction={complete}
        nextHref={next ? `/training/${pathSlug}/${courseSlug}/${next.slug}` : null}
        prevHref={prev ? `/training/${pathSlug}/${courseSlug}/${prev.slug}` : null}
        courseHref={`/training/${pathSlug}/${courseSlug}`}
      />
    </div>
  );
}
