"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { HiCheckCircle } from "@/lib/icons";
import { Button, Badge } from "@/components/ui";
import * as toast from "@/lib/toast";

interface Question {
  prompt: string;
  options: string[];
  correctIndex: number;
}

interface ModuleData {
  _id: string;
  name: string;
  type: "content" | "lab" | "competency-check";
  content: string;
  questions: Question[];
}

interface SidebarModule {
  _id: string;
  slug: string;
  name: string;
  type: "content" | "lab" | "competency-check";
}

interface Props {
  mod: ModuleData;
  isCompleted: boolean;
  completeAction: () => Promise<void>;
  nextHref: string | null;
  prevHref: string | null;
  courseHref: string;
  allModules?: SidebarModule[];
  completedIds?: string[];
  pathSlug?: string;
  courseSlug?: string;
}

export default function ModuleViewer({
  mod,
  isCompleted,
  completeAction,
  nextHref,
  prevHref,
  courseHref,
  allModules,
  completedIds = [],
  pathSlug,
  courseSlug,
}: Props) {
  const [completed, setCompleted] = useState(isCompleted);
  const [isPending, startTransition] = useTransition();

  // Quiz state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allCorrect =
    mod.type === "competency-check" &&
    mod.questions.every((q, i) => answers[i] === q.correctIndex);

  function handleMark() {
    startTransition(async () => {
      await completeAction();
      setCompleted(true);
      toast.success("Module complete! Progress saved.");
    });
  }

  function handleSubmitQuiz() {
    setSubmitted(true);
    if (allCorrect) {
      handleMark();
    } else {
      toast.info("Some answers were incorrect. Review the highlighted answers and try again.");
    }
  }

  return (
    <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8 lg:items-start">
      {/* Sidebar — module list */}
      {allModules && allModules.length > 0 && pathSlug && courseSlug && (
        <aside className="hidden lg:block">
          <nav className="sticky top-20 rounded-lg border border-surface bg-background p-3">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-foreground/40">
              Modules
            </p>
            <ul className="space-y-0.5">
              {allModules.map((m) => {
                const isCurrent = m._id === mod._id;
                const isDone = completedIds.includes(m._id);
                return (
                  <li key={m._id}>
                    <Link
                      href={`/training/${pathSlug}/${courseSlug}/${m.slug}`}
                      className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors duration-150 motion-reduce:transition-none ${
                        isCurrent
                          ? "bg-accent/15 font-medium text-accent"
                          : "text-foreground/70 hover:bg-surface"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isCurrent
                            ? "bg-accent"
                            : isDone
                            ? "bg-green-500"
                            : "border border-foreground/20 bg-surface"
                        }`}
                      />
                      <span className="flex-1 truncate">{m.name}</span>
                      {isDone && !isCurrent && (
                        <HiCheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>
      )}

      {/* Main content */}
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          {mod.type === "lab" && (
            <Badge variant="success" className="mb-2">Lab</Badge>
          )}
          {mod.type === "competency-check" && (
            <Badge variant="accent" className="mb-2">Quiz</Badge>
          )}
          <h1 className="text-2xl font-semibold text-foreground">{mod.name}</h1>
        </div>
        {completed && (
          <Badge variant="success" className="shrink-0 rounded-full py-1">
            <HiCheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Completed
          </Badge>
        )}
      </div>

      {/* Content */}
      {mod.type !== "competency-check" && (
        <div
          className={`rounded-lg border p-6 ${
            mod.type === "lab"
              ? "border-green-300 bg-green-50 dark:border-green-800/40 dark:bg-green-900/20"
              : "border-surface bg-background"
          }`}
        >
          <div className="prose dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground/90 prose-a:text-accent prose-code:font-mono prose-pre:bg-surface">
            <ReactMarkdown>{mod.content}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* Quiz */}
      {mod.type === "competency-check" && (
        <div className="space-y-6">
          {mod.questions.map((q, qi) => (
            <div key={qi} className="rounded-lg border border-surface bg-background p-5">
              <p className="mb-3 font-medium text-foreground">
                {qi + 1}. {q.prompt}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const selected = answers[qi] === oi;
                  const correct = submitted && oi === q.correctIndex;
                  const wrong = submitted && selected && oi !== q.correctIndex;

                  return (
                    <label
                      key={oi}
                      className={`flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm transition-colors ${
                        correct
                          ? "border-green-400 bg-green-50 text-green-800"
                          : wrong
                          ? "border-red-300 bg-red-50 text-red-700"
                          : selected
                          ? "border-accent/40 bg-accent/10 text-accent"
                          : "border-surface hover:bg-surface"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q${qi}`}
                        disabled={submitted}
                        checked={selected}
                        onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className="shrink-0"
                      />
                      {opt}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          {!submitted ? (
            <Button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(answers).length < mod.questions.length}
            >
              Submit Quiz
            </Button>
          ) : allCorrect ? (
            <p className="inline-flex items-center gap-1.5 font-medium text-green-700">
              <HiCheckCircle className="h-4 w-4" aria-hidden="true" />
              All correct! Module marked complete.
            </p>
          ) : (
            <div>
              <p className="mb-2 text-red-600">
                Some answers were incorrect. Review the highlighted answers and try again.
              </p>
              <Button variant="secondary" onClick={() => { setSubmitted(false); setAnswers({}); }}>
                Try again
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Mark complete (content + lab) */}
      {mod.type !== "competency-check" && !completed && (
        <div className="mt-6">
          <Button onClick={handleMark} disabled={isPending}>
            {isPending ? "Saving…" : "Mark complete"}
          </Button>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between border-t border-surface pt-6">
        <div>
          {prevHref ? (
            <Link
              href={prevHref}
              className="text-sm text-foreground/60 transition-colors duration-150 hover:text-foreground motion-reduce:transition-none"
            >
              ← Previous
            </Link>
          ) : (
            <Link href={courseHref} className="text-sm text-foreground/60 transition-colors duration-150 hover:text-foreground motion-reduce:transition-none">
              ← Back to course
            </Link>
          )}
        </div>
        <div>
          {nextHref && (
            <Link
              href={nextHref}
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Next →
            </Link>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
