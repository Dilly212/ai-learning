import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { Path } from "@/lib/models/Path";
import { Module, IModule } from "@/lib/models/Module";
import { getCompletedModuleIds } from "@/lib/data/progress";
import { markModuleComplete } from "@/lib/actions/progress";
import ModuleViewer from "@/components/ModuleViewer";
import Breadcrumb from "@/components/Breadcrumb";

type LeanPath = { _id: Types.ObjectId; name: string; slug: string };
type LeanCourse = { _id: Types.ObjectId; name: string; slug: string };
type NavModule = {
  _id: Types.ObjectId;
  slug: string;
  order: number;
  name: string;
  type: IModule["type"];
};

export default async function ModulePage({
  params,
}: PageProps<"/training/[pathSlug]/[courseSlug]/[moduleSlug]">) {
  const { pathSlug, courseSlug, moduleSlug } = await params;

  await connectDB();
  const path = (await Path.findOne({ slug: pathSlug }).lean()) as unknown as LeanPath | null;
  if (!path) notFound();

  const [courseWithNav, mod, completedIds] = await Promise.all([
    Course.findOne({ slug: courseSlug, path: path._id })
      .populate<{ modules: NavModule[] }>("modules", "slug order _id name type")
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
    <div>
      <Breadcrumb
        items={[
          { label: "Training", href: "/training" },
          { label: path.name, href: `/training/${pathSlug}` },
          { label: courseWithNav.name, href: `/training/${pathSlug}/${courseSlug}` },
          { label: mod.name },
        ]}
      />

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
        allModules={sorted.map((m) => ({
          _id: m._id.toString(),
          slug: m.slug,
          name: m.name,
          type: m.type,
        }))}
        completedIds={completedIds}
        pathSlug={pathSlug}
        courseSlug={courseSlug}
      />
    </div>
  );
}
