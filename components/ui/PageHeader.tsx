import React from "react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
}

export interface PageHeaderProps {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  arabicTitle?: string;
  description?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  calm?: boolean;
  className?: string;
}

const SITE = "https://eduforeveryone.com";

/**
 * Breadcrumb data for search engines, built from the same crumbs the page shows.
 * Returns null when it would be invalid: a label that is not plain text, or a
 * crumb before the last one that has no link.
 */
function breadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> | null {
  if (items.length < 2) return null;
  const valid = items.every(
    (b, i) => typeof b.label === "string" && (Boolean(b.href) || i === items.length - 1)
  );
  if (!valid) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      ...(b.href ? { item: `${SITE}${b.href}` } : {}),
    })),
  };
}

export default function PageHeader({
  title,
  eyebrow,
  arabicTitle,
  description,
  breadcrumbs,
  meta,
  actions,
  calm = false,
  className = "",
}: PageHeaderProps) {
  const schema = breadcrumbs ? breadcrumbSchema(breadcrumbs) : null;
  return (
    <section className={`efe-page-header ${className}`.trim()}>
      {schema && <JsonLd data={schema} />}
      {!calm && <div className="efe-page-header-pattern" aria-hidden="true" />}
      <div className="efe-page-header-inner">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="efe-page-header-breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((b, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span aria-hidden="true">›</span>}
                {b.href ? (
                  <Link href={b.href}>{b.label}</Link>
                ) : (
                  <span className="font-medium text-white">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex-1 min-w-0">
            {eyebrow && (
              <div className="efe-page-header-eyebrow">
                <span className="efe-page-header-dot" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>
            )}
            <h1>{title}</h1>
            {arabicTitle && (
              <p className="efe-page-header-arabic" dir="rtl">
                {arabicTitle}
              </p>
            )}
            {description && (
              <div className="efe-page-header-desc">{description}</div>
            )}
            {meta && <div className="mt-4">{meta}</div>}
          </div>

          {actions && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

