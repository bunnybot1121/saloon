import { STUDIO_STANDARDS, STYLIST_TEAM } from '../data/salonData';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import { BotanicalSprig, MirrorDoodle } from './SalonArt';
import { MadeForYouSticker } from './SalonStickers';

export function StudioTeamSection() {
  return (
    <section
      id="stylist-team"
      aria-label="Salon interior experience, hygiene standards, and stylist team"
      className="relative scroll-mt-16 bg-[var(--color-cream)] py-[var(--section-pad-y)] text-[var(--color-cherry)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        {/* Top Artistic Interior Spread */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[var(--color-coral-btn)]">
              <MirrorDoodle className="h-8 w-5" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">
                The Salon Experience
              </span>
            </div>

            <h2 className="heading-display mt-3 font-extrabold leading-[0.98] tracking-[-0.03em] text-[var(--color-cherry)]">
              <WordReveal
                words={[
                  { text: 'Specialists' },
                  { text: 'who' },
                  { text: 'listen', italic: true, className: 'text-[var(--color-coral)]' },
                ]}
              />
              <span className="block">before reaching for shears.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 lg:col-span-6 lg:flex-row lg:items-end">
            <p className="max-w-md text-base leading-relaxed text-[var(--color-ink-muted)]">
              Every station at LM Studio pairs senior creative direction with quiet acoustics,
              hospital-grade hygiene, and true-tone lighting calibrated for accurate hair colour and
              bridal tones.
            </p>
            <MadeForYouSticker className="hidden shrink-0 sm:inline-flex" />
          </div>
        </div>

        {/* Large Establishing + Architectural Close-Up Pair */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <RevealBlock className="lg:col-span-8">
            <figure className="group h-full">
              <div className="overflow-hidden rounded-[var(--radius-frame)] bg-[var(--color-petal-tint)]">
                <img
                  src="/frames_webp/frame_166.webp"
                  alt="LM Studio interior showing scalloped arched mirrors, sconces, and quilted chairs"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-[72%_48%] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-[var(--color-ink-muted)]">
                <span>Scalloped arched mirrors &amp; warm sconce lighting</span>
                <span className="text-[var(--color-coral-btn)]">Main Styling Floor</span>
              </figcaption>
            </figure>
          </RevealBlock>

          <RevealBlock delayMs={110} className="lg:col-span-4">
            <figure className="group flex h-full flex-col justify-between">
              <div className="overflow-hidden rounded-[var(--radius-frame)] bg-[var(--color-petal-tint)]">
                <img
                  src="/frames_webp/frame_040.webp"
                  alt="Close-up of LM Studio apothecary window shelves and botanical bottles"
                  loading="lazy"
                  className="aspect-[4/4] w-full object-cover object-[62%_64%] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-[var(--color-ink-muted)]">
                <span>Botanical formulations &amp; apothecary display</span>
                <BotanicalSprig className="size-5 text-[var(--color-teal)]" />
              </figcaption>
            </figure>
          </RevealBlock>
        </div>

        {/* Lower Editorial Split: Studio Standards + Stylists */}
        <div className="mt-16 grid gap-12 border-t border-[var(--color-border)] pt-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {STUDIO_STANDARDS.map((item) => (
              <div key={item.number} className="flex gap-4">
                <span className="font-display text-2xl font-semibold italic text-[var(--color-coral)]">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-cherry)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="divide-y divide-[var(--color-border)] lg:col-span-7 lg:border-l lg:border-[var(--color-border)] lg:pl-12">
            {STYLIST_TEAM.map((member, idx) => (
              <RevealBlock
                key={member.id}
                delayMs={idx * 80}
                className="py-6 first:pt-0 last:pb-0"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display flex size-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-petal)] text-lg font-bold text-[var(--color-cherry)]">
                    {member.initials}
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-teal)]">
                      {member.role} · {member.experience}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-bold text-[var(--color-cherry)] sm:text-3xl">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {member.specialty}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
