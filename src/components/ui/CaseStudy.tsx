import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CaseStudy as CaseStudyData } from "@/types";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-muted leading-relaxed marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function CaseStudy({ study }: { study: CaseStudyData }) {
  const t = useTranslations("case_study");
  const heading = "font-heading text-xl font-semibold mb-4";

  return (
    <article className="mb-8 space-y-8">
      <dl className="grid gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-2 md:grid-cols-3">
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-xs text-muted">{fact.label}</dt>
            <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className={heading}>{t("problem")}</h2>
        <p className="text-muted leading-relaxed">{study.problem}</p>
      </section>

      <section>
        <h2 className={heading}>{t("audience")}</h2>
        <BulletList items={study.audience} />
      </section>

      <section>
        <h2 className={heading}>{t("contributions")}</h2>
        <BulletList items={study.contributions} />
        {study.commitCharts && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {study.commitCharts.map((chart) => (
              <figure key={chart.src}>
                <Image
                  src={chart.src}
                  alt={chart.caption}
                  width={707}
                  height={465}
                  className="h-auto w-full rounded-xl border border-border"
                />
                <figcaption className="mt-2 text-sm text-muted">
                  {chart.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className={heading}>{t("features")}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {study.features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className={heading}>{t("architecture")}</h2>
        <BulletList items={study.architecture} />
      </section>

      {study.process && (
        <section>
          <h2 className={heading}>{t("process")}</h2>
          <p className="text-muted leading-relaxed">{study.process}</p>
        </section>
      )}
    </article>
  );
}
