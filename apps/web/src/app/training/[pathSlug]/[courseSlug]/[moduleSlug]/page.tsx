import Link from "next/link";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { Path } from "@/lib/models/Path";
import { Module, IModule } from "@/lib/models/Module";
import { getCompletedModuleIds } from "@/lib/data/progress";
import { markModuleComplete } from "@/lib/actions/progress";
import ModuleViewer from "@/components/ModuleViewer";

type LeanPath = { _id: Types.ObjectId; name: string; slug: string };
type LeanCourse = { _id: Types.ObjectId; name: string; slug: string };
type NavModule = { _id: Types.ObjectId; slug: string; order: number };

export default async function ModulePage({
  params,
}: PageProps<"/training/[pathSlug]/[courseSlug]/[moduleSlug]">) {
  const { pathSlug, courseSlug, moduleSlug } = await params;

  await connectDB();
  const path = (await Path.findOne({ slug: pathSlug }).lean()) as unknown as LeanPath | null;
  if (!path) notFound();

  // Fetch course with minimal nav info for siblings + current module content in parallel
  const [courseWithNav, mod, completedIds] = await Promise.all([
    Course.findOne({ slug: courseSlug, path: path._id })
      .populate<{ modules: NavModule[] }>("modules", "slug order _id")
      .lean() as Promise<(LeanCourse & { modules: NavModule[] }) | null>,
    Module.findOne({ slug: moduleSlug }).lean() as Promise<IModule | null>,
    getCompletedModuleIds(path._id.toString()),
  ]);

  if (!courseWithNav || !mod) notFound();

  const sorted = [...courseWithNav.modules].sort((a, b) => a.order - b.order);
  const currentIndex = sorted.findIndex((m) => m.slug === moduleSlug);
  if (currentIndex === -1) notFound();

  const prev = sorted[currentIndex - 1] ?? null;
  const next = sorted[currentIndex + 1] ?? null;
  const isCompleted = completedIds.includes(mod._id.toString());

  async function complete() {
    "use server";
    await markModuleComplete(
      mod!._id.toString(),
      courseWithNav!._id.toString(),
      path!._id.toString()
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 text-sm text-foreground/40">
        <Link href="/training" className="hover:text-foreground/70">Training</Link>
        {" / "}
        <Link href={`/training/${pathSlug}`} className="hover:text-foreground/70">{path.name}</Link>
        {" / "}
        <Link href={`/training/${pathSlug}/${courseSlug}`} className="hover:text-foreground/70">{courseWithNav.name}</Link>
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
