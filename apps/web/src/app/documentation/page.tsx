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
        <h1 className="text-2xl font-semibold text-foreground">Documentation</h1>
        <p className="mt-1 text-foreground/60">Reference material and internal guides.</p>
      </div>

      <div className="divide-y divide-surface rounded-lg border border-surface bg-background shadow-sm">
        {placeholderDocs.map((doc) => (
          <div key={doc.title} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-medium text-foreground">{doc.title}</p>
              <p className="text-sm text-foreground/60">{doc.category}</p>
            </div>
            <span className="rounded bg-surface px-2 py-0.5 text-xs text-foreground/50">
              Coming soon
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
