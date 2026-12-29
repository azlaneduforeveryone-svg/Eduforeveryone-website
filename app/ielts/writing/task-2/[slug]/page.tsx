import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { task2Pool } from "@/lib/ielts/writingData";
import { TASK2_MODEL_ANSWERS, getTask2ModelAnswerBySlug } from "@/lib/ielts/ielts-task2-model-answers";
import JsonLd, { breadcrumbLd } from "@/components/JsonLd";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export function generateStaticParams() {
  return TASK2_MODEL_ANSWERS.map(m => ({ slug: m.slug }));
}

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const model = getTask2ModelAnswerBySlug(params.slug);
  const prompt = model ? task2Pool.find(p => p.id === model.id) : undefined;
  if (!model || !prompt) return { title: "IELTS Writing Task 2 | EduForEveryone" };
  return {
    title: `IELTS Task 2 ${prompt.taskTypeLabel} Sample — ${model.topic}`,
    description: `IELTS Writing Task 2 (${prompt.taskTypeLabel}): ${model.topic}. Read the question and a sample Band 8 essay, then write your own with instant AI feedback.`,
    alternates: { canonical: `https://eduforeveryone.com/ielts/writing/task-2/${model.slug}` },
    openGraph: {
      title: `IELTS Task 2 ${prompt.taskTypeLabel} Sample — ${model.topic} | EduForEveryone`,
      description: `Free IELTS Writing Task 2 essay practice with a sample Band 8 model answer and AI feedback.`,
      url: `https://eduforeveryone.com/ielts/writing/task-2/${model.slug}`,
      siteName: "EduForEveryone",
      type: "article",
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const model = getTask2ModelAnswerBySlug(params.slug);
  const prompt = model ? task2Pool.find(p => p.id === model.id) : undefined;
  if (!model || !prompt) notFound();

  // The next 6 samples after this one, so every sample gets linked, not only the first 6.
  const position = TASK2_MODEL_ANSWERS.findIndex(m => m.slug === model.slug);
  const related = [1, 2, 3, 4, 5, 6].map(k => TASK2_MODEL_ANSWERS[(position + k) % TASK2_MODEL_ANSWERS.length]);

  const wordCount = model.modelAnswer.trim().split(/\s+/).length;

  return (
    <div className="efe-page">
      <JsonLd data={breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "IELTS", path: "/ielts" },
        { name: "Writing", path: "/ielts/writing" },
        { name: model.topic, path: `/ielts/writing/task-2/${model.slug}` },
      ])} />

      <section className="efe-page-header">
        <div className="efe-page-header-pattern" aria-hidden="true" />
        <div className="efe-page-header-inner">
          {/* Breadcrumbs */}
          <nav className="efe-page-header-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/ielts">IELTS</Link>
            <span aria-hidden="true">›</span>
            <Link href="/ielts/writing">Writing</Link>
            <span aria-hidden="true">›</span>
            <span className="font-medium text-white">Task 2 — {model.topic}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs px-2.5 py-1 rounded-full font-bold border efe-skill-writing">Task 2 — Essay</span>
            <span className="text-xs bg-white/15 text-white border border-white/25 px-2.5 py-1 rounded-full font-bold">{prompt.taskTypeLabel}</span>
            <span className="text-xs bg-white/10 text-white/85 border border-white/20 px-2.5 py-1 rounded-full">40 min · {prompt.minWords}+ words</span>
          </div>

          <h1>
            IELTS Task 2: {model.topic}
          </h1>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Task prompt */}
        <Card className="p-6 mb-5">
          <p className="text-xs font-bold text-efe-muted uppercase tracking-wide mb-2">The Question</p>
          <p className="text-efe-fg text-sm leading-relaxed whitespace-pre-line">{prompt.prompt}</p>
          {prompt.planningHints?.length > 0 && (
            <div className="mt-4 bg-efe-bg border border-efe-line rounded-xl p-4">
              <p className="text-xs font-bold text-efe-muted uppercase tracking-wide mb-2">How to approach it</p>
              <ul className="space-y-1.5">
                {prompt.planningHints.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-efe-fg">
                    <span className="text-efe-accent font-bold flex-shrink-0">•</span>{h}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* Start Writing CTA — deep-links into the editor with this prompt preloaded */}
        <Button
          href={`/ielts/writing?prompt=${prompt.id}`}
          variant="primary"
          size="lg"
          className="w-full mb-8"
        >
          Start Writing This Essay →
        </Button>

        {/* Model answer */}
        <div className="bg-efe-accent-soft border border-efe-line rounded-2xl p-6">
          <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
            <h2 className="font-bold text-efe-fg font-display">Sample Band 8 Response</h2>
            <span className="text-xs text-efe-accent-ink font-semibold">{wordCount} words</span>
          </div>
          <p className="text-xs text-efe-muted mb-4">
            Written by EduForEveryone — for guidance only. Not an official examiner response.
          </p>
          <div className="bg-efe-surface border border-efe-line rounded-xl p-5 space-y-3">
            {model.modelAnswer.split("\n\n").map((para, i) => (
              <p key={i} className="text-efe-fg text-sm leading-relaxed">{para}</p>
            ))}
          </div>
        </div>

        {/* Other Task 2 prompts */}
        <div className="mt-10">
          <h2 className="text-lg font-bold text-efe-fg font-display mb-4">More IELTS Task 2 Practice</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map(m => {
              const p = task2Pool.find(x => x.id === m.id);
              return (
                <Card
                  key={m.slug}
                  href={`/ielts/writing/task-2/${m.slug}`}
                  className="flex-row items-center justify-between p-4"
                >
                  <div>
                    <p className="font-semibold text-efe-fg text-sm group-hover:text-efe-accent transition-colors">{m.topic}</p>
                    <p className="text-xs text-efe-muted">{p?.taskTypeLabel}</p>
                  </div>
                  <span className="text-efe-muted group-hover:text-efe-accent transition-colors">→</span>
                </Card>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Link href="/ielts/writing" className="text-efe-accent-ink text-sm font-semibold hover:underline">
              ← Back to all Writing practice
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
