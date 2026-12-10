import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Award,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  GitCommitHorizontal,
  GraduationCap,
  Layers,
  Milestone,
  Rocket,
  Server,
  ShieldCheck,
  Tag,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import {
  journeyEntries,
  type JourneyCategory,
  type JourneyEntry,
} from '@/data/journey';

const CATEGORY_META: Record<
  JourneyCategory,
  { icon: LucideIcon; badgeClass: string }
> = {
  Milestone: {
    icon: Milestone,
    badgeClass: 'bg-primary/15 text-primary border-primary/40',
  },
  Work: {
    icon: Briefcase,
    badgeClass: 'bg-terminal-blue/15 text-terminal-blue border-terminal-blue/40',
  },
  Education: {
    icon: GraduationCap,
    badgeClass: 'bg-terminal-green/15 text-terminal-green border-terminal-green/40',
  },
  Platform: {
    icon: Server,
    badgeClass: 'bg-secondary/15 text-secondary border-secondary/40',
  },
  Observability: {
    icon: Activity,
    badgeClass: 'bg-terminal-cyan/15 text-terminal-cyan border-terminal-cyan/40',
  },
  Certification: {
    icon: Award,
    badgeClass: 'bg-terminal-yellow/15 text-terminal-yellow border-terminal-yellow/40',
  },
  'Side Project': {
    icon: Rocket,
    badgeClass: 'bg-accent/15 text-accent border-accent/40',
  },
  'Write-up': {
    icon: FileText,
    badgeClass: 'bg-terminal-orange/15 text-terminal-orange border-terminal-orange/40',
  },
};

const getTechIcon = (tech: string): LucideIcon => {
  const key = tech.toLowerCase();
  if (key.includes('kubernetes') || key.includes('docker')) return Container;
  if (key.includes('azure') || key.includes('aws') || key.includes('cloud')) return Cloud;
  if (key.includes('terraform') || key.includes('ansible') || key.includes('helm')) return Layers;
  if (key.includes('flux') || key.includes('git')) return GitBranch;
  if (key.includes('signoz') || key.includes('otel') || key.includes('opentelemetry')) return Activity;
  if (key.includes('security') || key.includes('rbac') || key.includes('iam')) return ShieldCheck;
  if (key.includes('ci/cd') || key.includes('actions') || key.includes('devops')) return Workflow;
  if (key.includes('postgres') || key.includes('sql') || key.includes('database')) return Database;
  if (key.includes('powershell') || key.includes('shell') || key.includes('bash')) return Terminal;
  if (key.includes('react') || key.includes('typescript') || key.includes('tailwind')) return Code2;
  return Cpu;
};

const usePrefersReducedMotion = () => {
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return prefersReduced;
};

interface JourneyCardProps {
  entry: JourneyEntry;
  index: number;
  side: 'left' | 'right' | 'center';
  isVisible: boolean;
  isExpanded: boolean;
  prefersReducedMotion: boolean;
  onToggleExpand: (id: string) => void;
  registerRef: (id: string, el: HTMLLIElement | null) => void;
}

const JourneyCard = ({
  entry,
  index,
  side,
  isVisible,
  isExpanded,
  prefersReducedMotion,
  onToggleExpand,
  registerRef,
}: JourneyCardProps) => {
  const categoryMeta = CATEGORY_META[entry.category];
  const CategoryIcon = categoryMeta.icon;
  const isMilestone = Boolean(entry.milestone);
  const hasExpandableDetails = Boolean(
    entry.details || entry.description || entry.subtitle || entry.tech?.length || entry.link
  );
  const panelId = `journey-details-${entry.id}`;
  const isExternalLink = entry.link ? /^https?:\/\//i.test(entry.link.url) : false;

  const hiddenTransformClass = prefersReducedMotion
    ? ''
    : side === 'left'
      ? 'opacity-0 translate-y-2 md:-translate-x-3 md:translate-y-0'
      : side === 'right'
        ? 'opacity-0 translate-y-2 md:translate-x-3 md:translate-y-0'
        : 'opacity-0 translate-y-3';

  const visibilityClass =
    prefersReducedMotion || isVisible
      ? 'opacity-100 translate-x-0 translate-y-0'
      : hiddenTransformClass;

  const staggerDelay = prefersReducedMotion
    ? undefined
    : { transitionDelay: `${Math.min(index, 5) * 45}ms` };

  const layoutPositionClass =
    side === 'center'
      ? 'pl-8 md:pl-0 md:max-w-md md:mx-auto'
      : side === 'left'
        ? 'pl-8 md:pl-0 md:w-1/2 md:pr-6'
        : 'pl-8 md:pl-0 md:w-1/2 md:ml-auto md:pl-6';

  const nodePositionClass =
    side === 'center'
      ? 'left-3.5 top-3.5 -translate-x-1/2 md:left-1/2 md:-top-2.5'
      : side === 'left'
        ? 'left-3.5 top-4 -translate-x-1/2 md:left-full'
        : 'left-3.5 top-4 -translate-x-1/2 md:left-0';

  const tileHeaderContent = (
    <>
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-muted border border-border text-[11px] font-mono text-primary flex-shrink-0">
        <Tag className="w-2.5 h-2.5" aria-hidden="true" />
        <span>{entry.year}</span>
      </span>

      <div className="flex-1 min-w-0">
        <h3
          className={`font-semibold text-foreground leading-snug ${
            isMilestone ? 'text-sm md:text-base' : 'text-xs md:text-sm'
          }`}
        >
          {entry.title}
        </h3>
        {entry.organization && (
          <p className="text-[11px] font-mono text-muted-foreground truncate mt-0.5">
            {entry.organization}
          </p>
        )}
      </div>
    </>
  );

  return (
    <li
      ref={(el) => registerRef(entry.id, el)}
      data-entry-id={entry.id}
      className={`relative ${layoutPositionClass} ${
        prefersReducedMotion ? '' : 'transition-all duration-300 ease-out'
      } ${visibilityClass}`}
      style={staggerDelay}
    >
      {/* Uniform Commit Node aligned directly on the Spine */}
      <div
        aria-hidden="true"
        className={`absolute flex items-center justify-center rounded-full border-2 border-primary bg-background z-10 ${nodePositionClass} ${
          isMilestone
            ? 'w-5 h-5 text-primary shadow-[0_0_12px_hsl(var(--primary)/0.45)]'
            : 'w-3 h-3'
        }`}
      >
        {isMilestone && <GitCommitHorizontal className="w-3 h-3" />}
      </div>

      {/* Horizontal Branch Connector (Desktop alternating tiles) */}
      {side !== 'center' && (
        <div
          aria-hidden="true"
          className={`hidden md:block absolute top-[21px] w-6 h-px bg-border ${
            side === 'left' ? 'right-0' : 'left-0'
          }`}
        />
      )}

      {/* Mobile horizontal branch connector */}
      <div
        aria-hidden="true"
        className="md:hidden absolute left-[20px] top-[21px] w-3 h-px bg-border"
      />

      {/* Compact Tile: only highlights Year + Title by default */}
      <article
        className={`bg-card border rounded-lg overflow-hidden card-glow transition-colors duration-200 ${
          isMilestone
            ? 'border-primary/60 shadow-[0_0_20px_hsl(var(--primary)/0.14)] ring-1 ring-primary/20'
            : 'border-border hover:border-primary/40'
        }`}
      >
        {hasExpandableDetails ? (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={() => onToggleExpand(entry.id)}
            className={`w-full text-left flex items-center gap-2.5 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset ${
              isMilestone ? 'px-4 py-3' : 'px-3.5 py-2.5'
            }`}
          >
            {tileHeaderContent}

            <ChevronDown
              className={`w-3.5 h-3.5 text-muted-foreground flex-shrink-0 ${
                prefersReducedMotion ? '' : 'transition-transform duration-200'
              } ${isExpanded ? 'rotate-180 text-primary' : ''}`}
              aria-hidden="true"
            />
          </button>
        ) : (
          <div
            className={`flex items-center gap-2.5 ${
              isMilestone ? 'px-4 py-3' : 'px-3.5 py-2.5'
            }`}
          >
            {tileHeaderContent}
          </div>
        )}

        {/* Expanded Details Panel (shown only on click) */}
        {hasExpandableDetails && isExpanded && (
          <div
            id={panelId}
            className={`px-3.5 pb-3.5 pt-2.5 border-t border-border/60 space-y-2.5 ${
              prefersReducedMotion ? '' : 'animate-fade-in-up'
            }`}
          >
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${categoryMeta.badgeClass}`}
              >
                <CategoryIcon className="w-3 h-3" aria-hidden="true" />
                <span>{entry.category}</span>
              </span>
              <span className="text-muted-foreground">{entry.date}</span>
              {entry.isPlaceholder && (
                <span className="ml-auto px-1.5 py-0.5 rounded border border-border bg-muted/60 text-[10px] text-muted-foreground">
                  sample
                </span>
              )}
            </div>

            {entry.subtitle && (
              <p className="text-xs font-mono text-primary">{entry.subtitle}</p>
            )}

            {entry.description && (
              <p className="text-xs text-muted-foreground leading-relaxed">
                {entry.description}
              </p>
            )}

            {entry.details?.summary && (
              <p className="text-xs text-foreground/90 leading-relaxed">
                {entry.details.summary}
              </p>
            )}

            {entry.details?.highlights && entry.details.highlights.length > 0 && (
              <ul className="space-y-1">
                {entry.details.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-1.5 text-xs text-muted-foreground"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            {entry.tech && entry.tech.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {entry.tech.map((techName) => {
                  const TechIcon = getTechIcon(techName);
                  return (
                    <span
                      key={techName}
                      className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono rounded border border-border bg-muted/60 text-foreground/90"
                    >
                      <TechIcon className="w-3 h-3 text-secondary" aria-hidden="true" />
                      <span>{techName}</span>
                    </span>
                  );
                })}
              </div>
            )}

            {entry.details?.image && (
              <figure className="space-y-1.5 pt-1">
                <div className="aspect-video w-full overflow-hidden rounded-md border border-border bg-muted/40">
                  <img
                    src={entry.details.image.src}
                    alt={entry.details.image.alt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                </div>
                {entry.details.image.caption && (
                  <figcaption className="text-[11px] font-mono text-muted-foreground">
                    # {entry.details.image.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {entry.link && (
              <div className="pt-1">
                <a
                  href={entry.link.url}
                  target={isExternalLink ? '_blank' : undefined}
                  rel={isExternalLink ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-secondary hover:underline rounded px-1 py-0.5 -ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span>{entry.link.label}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </article>
    </li>
  );
};

const Journey = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const [scrollProgress, setScrollProgress] = useState(0);

  const listRef = useRef<HTMLOListElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const prefersReducedMotion = usePrefersReducedMotion();

  const registerRef = (id: string, el: HTMLLIElement | null) => {
    if (el) {
      itemRefs.current.set(id, el);
    } else {
      itemRefs.current.delete(id);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Scroll-triggered reveal via IntersectionObserver
  useEffect(() => {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      const allVisible: Record<string, boolean> = {};
      for (const entry of journeyEntries) {
        allVisible[entry.id] = true;
      }
      setVisibleIds(allVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyVisible: Record<string, boolean> = {};
        let hasUpdates = false;

        for (const item of entries) {
          if (item.isIntersecting) {
            const id = (item.target as HTMLElement).dataset.entryId;
            if (id) {
              newlyVisible[id] = true;
              hasUpdates = true;
            }
            observer.unobserve(item.target);
          }
        }

        if (hasUpdates) {
          setVisibleIds((prev) => ({ ...prev, ...newlyVisible }));
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    for (const entry of journeyEntries) {
      const el = itemRefs.current.get(entry.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Spine scroll-progress fill
  useEffect(() => {
    if (prefersReducedMotion) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = listRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const raw = (triggerY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.min(1, Math.max(0, raw));
      setScrollProgress(clamped);
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [prefersReducedMotion]);

  let alternatingCounter = 0;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-20 px-6 bg-background border-b border-border/60"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 id="journey-heading" className="section-header text-2xl font-bold">
          <span className="text-secondary">git log</span> --oneline --journey
        </h2>

        {/* Compact Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Base Spine */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"
          />

          {/* Scroll Progress Fill Spine */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent origin-top"
            style={{
              transform: `scaleY(${scrollProgress})`,
              transition: prefersReducedMotion ? 'none' : 'transform 120ms linear',
            }}
          />

          <ol ref={listRef} className="relative space-y-3.5 md:space-y-4">
            {journeyEntries.map((entry, index) => {
              const side: 'left' | 'right' | 'center' = entry.milestone
                ? 'center'
                : alternatingCounter++ % 2 === 0
                  ? 'left'
                  : 'right';

              return (
                <JourneyCard
                  key={entry.id}
                  entry={entry}
                  index={index}
                  side={side}
                  isVisible={Boolean(visibleIds[entry.id])}
                  isExpanded={Boolean(expandedIds[entry.id])}
                  prefersReducedMotion={prefersReducedMotion}
                  onToggleExpand={toggleExpand}
                  registerRef={registerRef}
                />
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Journey;
