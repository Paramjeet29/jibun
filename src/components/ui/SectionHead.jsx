/** A section's number and name sit in the narrow label column, its title in the wide one. */
export default function SectionHead({ index, label, title, id }) {
  return (
    <div className="rail-grid mb-10 items-baseline md:mb-16">
      <p className="flex items-baseline gap-3 text-sm font-medium text-muted">
        <span className="font-mono text-xs text-accent">{index}</span>
        {label}
      </p>
      <h2 id={id} className="max-w-[18ch] text-4xl leading-[1.02] tracking-[-.02em]">
        {title}
      </h2>
    </div>
  )
}
