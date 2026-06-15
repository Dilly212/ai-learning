export const metadata = {
  title: "Documentation | Learn",
};

const placeholderDocs = [
  { title: "Getting Started", category: "Overview" },
  { title: "Architecture Overview", category: "Reference" },
  { title: "API Guidelines", category: "Reference" },
  { title: "Onboarding Guide", category: "Guides" },
  { title: "Deployment Runbook", category: "Guides" },
];

export default function DocumentationPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Documentation</h1>
        <p className="mt-1 text-gray-500">Reference material and internal guides.</p>
      </div>

      <div className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white shadow-sm">
        {placeholderDocs.map((doc) => (
          <div key={doc.title} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-medium text-gray-900">{doc.title}</p>
              <p className="text-sm text-gray-500">{doc.category}</p>
            </div>
            <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
              Coming soon
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
