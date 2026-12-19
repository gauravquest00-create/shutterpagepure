import "./SectionHeading.css";

interface SectionHeadingProps {
  eyebrow?: string;
  titlePrefix: string;
  titleHighlight?: string;
  titleSuffix?: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
}

export default function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  subtitle,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <span className="eyebrow-label section-heading__eyebrow">{eyebrow}</span>}
      <HeadingTag className="section-heading__title">
        {titlePrefix}
        {titleHighlight && (
          <>
            {" "}
            <em className="serif-italic-accent">{titleHighlight}</em>
          </>
        )}
        {titleSuffix && <> {titleSuffix}</>}
      </HeadingTag>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
