import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Path } from "@/lib/models/Path";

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
        <h1 className="text-2xl font-semibold text-gray-900">Training</h1>
        <p className="mt-1 text-gray-500">Choose a learning path to get started.</p>
      </div>

      {paths.length === 0 ? (
        <p className="text-sm text-gray-400">No paths available yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path._id.toString()}
              href={`/training/${path.slug}`}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <h2 className="font-medium text-gray-900">{path.name}</h2>
              <p className="mt-2 text-sm text-gray-500">{path.description}</p>
              <p className="mt-3 text-xs text-blue-600">
                {path.courses.length} course{path.courses.length !== 1 ? "s" : ""}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
