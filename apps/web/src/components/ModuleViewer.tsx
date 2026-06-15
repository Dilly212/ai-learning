"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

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

interface Props {
  mod: ModuleData;
  isCompleted: boolean;
  completeAction: () => Promise<void>;
  nextHref: string | null;
  prevHref: string | null;
  courseHref: string;
}

export default function ModuleViewer({
  mod,
  isCompleted,
  completeAction,
  nextHref,
  prevHref,
  courseHref,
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
    });
  }

  function handleSubmitQuiz() {
    setSubmitted(true);
    if (allCorrect) handleMark();
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          {mod.type === "lab" && (
            <span className="mb-2 inline-block rounded bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
              Lab
            </span>
          )}
          {mod.type === "competency-check" && (
            <span className="mb-2 inline-block rounded bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-700">
              Quiz
            </span>
          )}
          <h1 className="text-2xl font-semibold text-gray-900">{mod.name}</h1>
        </div>
        {completed && (
          <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
            ✓ Completed
          </span>
        )}
      </div>

      {/* Content */}
      {mod.type !== "competency-check" && (
        <div
          className={`rounded-lg border p-6 ${
            mod.type === "lab"
              ? "border-green-200 bg-green-50"
              : "border-gray-200 bg-white"
          }`}
        >
          <div className="prose prose-gray max-w-none">
            <ReactMarkdown>{mod.content}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* Quiz */}
      {mod.type === "competency-check" && (
        <div className="space-y-6">
          {mod.questions.map((q, qi) => (
            <div key={qi} className="rounded-lg border border-gray-200 bg-white p-5">
              <p className="mb-3 font-medium text-gray-900">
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
                          ? "border-blue-400 bg-blue-50 text-blue-800"
                          : "border-gray-200 hover:bg-gray-50"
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
            <button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(answers).length < mod.questions.length}
              className="rounded-md bg-purple-600 px-5 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:opacity-50"
            >
              Submit Quiz
            </button>
          ) : allCorrect ? (
            <p className="font-medium text-green-700">
              ✓ All correct! Module marked complete.
            </p>
          ) : (
            <div>
              <p className="mb-2 text-red-600">
                Some answers were incorrect. Review the highlighted answers and try again.
              </p>
              <button
                onClick={() => { setSubmitted(false); setAnswers({}); }}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
              >
                Try again
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mark complete (content + lab) */}
      {mod.type !== "competency-check" && !completed && (
        <div className="mt-6">
          <button
            onClick={handleMark}
            disabled={isPending}
            className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? "Saving…" : "Mark complete"}
          </button>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
        <div>
          {prevHref ? (
            <Link
              href={prevHref}
              className="text-sm text-gray-500 hover:text-gray-800"
            >
              ← Previous
            </Link>
          ) : (
            <Link href={courseHref} className="text-sm text-gray-500 hover:text-gray-800">
              ← Back to course
            </Link>
          )}
        </div>
        <div>
          {nextHref && (
            <Link
              href={nextHref}
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
            >
              Next →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
