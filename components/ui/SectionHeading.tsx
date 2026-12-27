interface SectionHeadingProps {
  label: string;
  title: string;
  id?: string;
  description?: string;
}

export default function SectionHeading({
  label,
  title,
  id,
  description,
}: SectionHeadingProps) {
  return (
    <header className="section-heading-group">
      <p className="section-label">{label}</p>
      <h2 className="section-heading" id={id} tabIndex={-1}>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </header>
  );
}
