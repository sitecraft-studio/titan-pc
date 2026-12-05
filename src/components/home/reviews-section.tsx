import { BadgeCheck, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { RatingStars } from "@/components/shared/rating-stars";
import { reviews } from "@/data/reviews";
import { getInitials } from "@/lib/utils";

const distribution = [
  { stars: 5, percent: 89 },
  { stars: 4, percent: 8 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
];

export function ReviewsSection() {
  const featured = reviews.slice(0, 4);

  return (
    <section className="section relative overflow-hidden" id="reviews">
      <div className="pointer-events-none absolute -left-32 top-1/2 size-[380px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative">
        <Reveal>
          <SectionHeading
            eyebrow="Отзывы"
            title="Нам доверяют победы"
            description="Реальные истории геймеров, стримеров и тех, кто работает на своём ПК. Без фильтрации и заказных отзывов."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-surface/60 p-6 sm:p-7">
              <div>
                <div className="flex items-end gap-3">
                  <span className="font-display text-5xl font-extrabold leading-none text-white">
                    4.9
                  </span>
                  <div className="pb-1">
                    <RatingStars rating={4.9} showValue={false} size="md" />
                    <div className="mt-1 text-xs text-muted">1 200+ отзывов</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  {distribution.map((row) => (
                    <div key={row.stars} className="flex items-center gap-3 text-xs">
                      <span className="flex w-8 items-center gap-1 text-muted">
                        {row.stars}
                        <Star className="size-3 fill-muted/40 text-muted/40" />
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-muted">{row.percent}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-success/20 bg-success/[0.06] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-success">
                  <BadgeCheck className="size-4" />
                  Только проверенные покупатели
                </div>
                <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">
                  Отзывы оставляют клиенты после получения заказа. Мы не удаляем
                  негатив — решаем проблемы.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((review, index) => (
              <Reveal key={review.id} delay={0.08 + index * 0.07}>
                <article className="group flex h-full flex-col rounded-3xl border border-white/[0.07] bg-surface/60 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/20 sm:p-6">
                  <div className="flex items-start justify-between">
                    <RatingStars rating={review.rating} showValue={false} />
                    <Quote className="size-6 text-white/[0.08] transition-colors duration-500 group-hover:text-accent/25" />
                  </div>
                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-white/80">
                    «{review.text}»
                  </p>

                  <div className="mt-auto flex items-center gap-3 border-t border-white/[0.06] pt-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-[0.65rem] font-bold text-white">
                      {getInitials(review.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                        {review.name}
                        {review.verified && (
                          <BadgeCheck className="size-3.5 shrink-0 text-accent" />
                        )}
                      </div>
                      <div className="truncate text-[0.65rem] text-muted">
                        {review.city} · {review.date}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 truncate rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-[0.65rem] text-muted">
                    {review.product}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
