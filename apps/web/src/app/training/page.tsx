import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Path } from "@/lib/models/Path";
import EmptyState from "@/components/EmptyState";
import { HiAcademicCap } from "@/lib/icons";

export const metadata = { title: "Training | Learn" };

async function getPaths() {
  await connectDB();
  return Path.find({}).lean();
}

export default async function TrainingPage() {
  const paths = await getPaths();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Training</h1>
        <p className="mt-1 text-foreground/60">Choose a learning path to get started.</p>
      </div>

      {paths.length === 0 ? (
        <EmptyState
          icon={<HiAcademicCap />}
          heading="No paths yet"
          body="Learning paths will appear here once they've been created."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path._id.toString()}
              href={`/training/${path.slug}`}
              className="rounded-lg border border-surface bg-background p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="font-medium text-foreground">{path.name}</h2>
              <p className="mt-2 text-sm text-foreground/60">{path.description}</p>
              <p className="mt-3 text-xs text-accent">
                {path.courses.length} course{path.courses.length !== 1 ? "s" : ""}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
