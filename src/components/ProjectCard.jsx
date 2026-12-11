import { ArrowUpRight, FileText } from "lucide-react";

function ValuationChart({ chart }) {
  const maxPrice = 50;
  const dsePercent = Math.round((chart.dsePrice / maxPrice) * 100);
  const dcfPercent = Math.round((chart.dcfPrice / maxPrice) * 100);

  return (
    <div className="rounded-xl border border-hairline bg-raised p-4">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-hairline">
        <span className="text-xs text-ink-secondary">Equity valuation vs market price</span>
        <span className="font-mono text-xs font-medium text-accent tabular-nums text-right">
          {chart.upsideLabel}
        </span>
      </div>

      {/* Price Comparison Bars */}
      <div className="mt-4 space-y-3">
        <div>
          <div className="flex items-baseline justify-between text-xs mb-1.5">
            <span className="text-ink font-medium">DCF estimate ({chart.horizon})</span>
            <span className="font-mono font-medium text-ink tabular-nums">
              Tk {chart.dcfPrice.toFixed(2)}
            </span>
          </div>
          <div className="h-2.5 w-full rounded bg-page border border-hairline overflow-hidden">
            <div
              className="h-full rounded-l bg-accent"
              style={{ width: `${dcfPercent}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between text-xs mb-1.5">
            <span className="text-ink-secondary">DSE market price</span>
            <span className="font-mono text-ink-secondary tabular-nums">
              Tk {chart.dsePrice.toFixed(2)}
            </span>
          </div>
          <div className="h-2.5 w-full rounded bg-page border border-hairline overflow-hidden">
            <div
              className="h-full rounded-l bg-ink-muted/50"
              style={{ width: `${dsePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Monte Carlo Variance Share */}
      <div className="mt-4 pt-3 border-t border-hairline">
        <div className="flex items-baseline justify-between text-xs mb-1.5">
          <span className="text-ink-secondary">Monte Carlo variance attribution</span>
          <span className="font-mono text-ink tabular-nums">
            WACC {chart.waccVarianceShare}%
          </span>
        </div>
        <div className="flex h-2 w-full rounded overflow-hidden bg-page border border-hairline">
          <div
            className="h-full bg-accent"
            style={{ width: `${chart.waccVarianceShare}%` }}
            title={`WACC accounts for ${chart.waccVarianceShare}% of valuation variance`}
          />
          <div
            className="h-full bg-ink-muted/25"
            style={{ width: `${100 - chart.waccVarianceShare}%` }}
          />
        </div>
      </div>

      {/* Model Parameters Row */}
      <div className="mt-3 pt-3 border-t border-hairline grid grid-cols-3 gap-2">
        <div>
          <span className="block text-[11px] text-ink-muted">WACC</span>
          <span className="font-mono text-xs font-medium text-ink tabular-nums">{chart.wacc}</span>
        </div>
        <div>
          <span className="block text-[11px] text-ink-muted">Terminal growth</span>
          <span className="font-mono text-xs font-medium text-ink tabular-nums">
            {chart.terminalGrowth}
          </span>
        </div>
        <div>
          <span className="block text-[11px] text-ink-muted">Simulations</span>
          <span className="font-mono text-xs font-medium text-ink tabular-nums">{chart.trials}</span>
        </div>
      </div>
    </div>
  );
}

function DashboardChart({ chart }) {
  return (
    <div className="rounded-xl border border-hairline bg-raised p-4">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-hairline">
        <span className="text-xs text-ink-secondary">Commercial performance summary</span>
        <span className="font-mono text-xs font-medium text-accent tabular-nums text-right">
          {chart.growth} ({chart.growthPeriod})
        </span>
      </div>

      {/* KPI Figures Grid */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <span className="block text-[11px] text-ink-muted">Total sales</span>
          <span className="mt-1 block font-mono text-lg font-medium text-ink tabular-nums">
            {chart.sales}
          </span>
        </div>
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <span className="block text-[11px] text-ink-muted">Total profit</span>
          <span className="mt-1 block font-mono text-lg font-medium text-ink tabular-nums">
            {chart.profit}
          </span>
        </div>
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <span className="block text-[11px] text-ink-muted">Sales growth</span>
          <span className="mt-1 block font-mono text-lg font-medium text-accent tabular-nums">
            {chart.growth}
          </span>
        </div>
      </div>

      {/* Regional Share Bar */}
      <div className="mt-4 pt-3 border-t border-hairline">
        <div className="flex items-baseline justify-between text-xs mb-1.5">
          <span className="text-ink-secondary">Regional contribution (West leads)</span>
          <span className="font-mono text-ink tabular-nums">
            West {chart.westShare}%
          </span>
        </div>
        <div className="flex h-2.5 w-full rounded overflow-hidden bg-page border border-hairline">
          <div
            className="h-full bg-accent"
            style={{ width: `${chart.westShare}%` }}
            title={`West region accounts for ${chart.westShare}% of total sales`}
          />
          <div
            className="h-full bg-ink-muted/25"
            style={{ width: `${100 - chart.westShare}%` }}
          />
        </div>
      </div>

      {/* Dimensions Coverage */}
      <div className="mt-3 pt-3 border-t border-hairline flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="text-ink-muted">
          Sliced across {chart.dimensions.join(", ").toLowerCase()}
        </span>
        <span className="font-mono text-ink-secondary tabular-nums">
          {chart.visualCount} visuals
        </span>
      </div>
    </div>
  );
}

function ProfitLeakChart({ chart }) {
  return (
    <div className="rounded-xl border border-hairline bg-raised p-4">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-hairline">
        <span className="text-xs text-ink-secondary">Profit-leak diagnostic summary</span>
        <span className="font-mono text-xs font-medium text-accent tabular-nums text-right">
          {chart.margin}
        </span>
      </div>

      {/* KPI Figures Grid */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <span className="block text-[11px] text-ink-muted">Total sales</span>
          <span className="mt-1 block font-mono text-lg font-medium text-ink tabular-nums">
            {chart.sales}
          </span>
        </div>
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <span className="block text-[11px] text-ink-muted">Total profit</span>
          <span className="mt-1 block font-mono text-lg font-medium text-ink tabular-nums">
            {chart.profit}
          </span>
        </div>
        <div className="rounded-lg border border-hairline bg-surface p-3">
          <span className="block text-[11px] text-ink-muted">30%+ disc. loss</span>
          <span className="mt-1 block font-mono text-lg font-medium text-accent tabular-nums">
            {chart.discountLoss}
          </span>
        </div>
      </div>

      {/* Regional Deep-Discount Loss Share Bar */}
      <div className="mt-4 pt-3 border-t border-hairline">
        <div className="flex items-baseline justify-between text-xs mb-1.5">
          <span className="text-ink-secondary">Deep-discount loss share (Central &amp; East)</span>
          <span className="font-mono text-ink tabular-nums">
            {chart.centralEastShare}%
          </span>
        </div>
        <div className="flex h-2.5 w-full rounded overflow-hidden bg-page border border-hairline">
          <div
            className="h-full bg-accent"
            style={{ width: `${chart.centralEastShare}%` }}
            title={`Central and East account for ${chart.centralEastShare}% of 30%+ discount losses`}
          />
          <div
            className="h-full bg-ink-muted/25"
            style={{ width: `${100 - chart.centralEastShare}%` }}
          />
        </div>
      </div>

      {/* Filters Coverage */}
      <div className="mt-3 pt-3 border-t border-hairline flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="text-ink-muted">
          Filtered by {chart.filters.join(", ").toLowerCase()}
        </span>
        <span className="font-mono text-ink-secondary tabular-nums">
          {chart.orderLines} orders
        </span>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpenDetails }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6">
      <div>
        {/* Data Visual Moment */}
        {project.chart.kind === "valuation" ? (
          <ValuationChart chart={project.chart} />
        ) : project.chart.kind === "profit-leak" ? (
          <ProfitLeakChart chart={project.chart} />
        ) : (
          <DashboardChart chart={project.chart} />
        )}

        {/* Project Header & Meta */}
        <div className="mt-5 flex items-baseline justify-between gap-3">
          <span className="text-xs text-ink-secondary">{project.type}</span>
          <span className="font-mono text-xs text-ink-muted tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-1.5 font-display text-2xl font-normal tracking-tight text-ink">
          {project.title}
        </h3>

        {project.summary && (
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {project.summary}
          </p>
        )}

        {/* Bullet Points */}
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-secondary">
          {project.bulletPoints.map((point, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* What It Shows */}
        {project.whatItShows && (
          <p className="mt-4 pt-3 border-t border-hairline text-xs leading-relaxed text-ink-secondary">
            <span className="font-medium text-ink">What it shows: </span>
            {project.whatItShows}
          </p>
        )}

        {/* Tools */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-hairline bg-raised px-2 py-0.5 font-mono text-xs text-ink-secondary"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center gap-3 pt-4 border-t border-hairline">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white dark:bg-ink dark:text-page transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span>{project.liveLabel}</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </a>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-hairline bg-raised px-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-page active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{project.repoLabel || "GitHub"}</span>
            <ArrowUpRight className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
          </a>
        )}

        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-hairline bg-raised px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-page active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FileText className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
          <span>Details</span>
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
