import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, heading, sub, align = "left" }) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col gap-3 mb-12 md:mb-16 max-w-2xl ${alignClass}`}>
      {eyebrow && <span className="eyebrow flex items-center gap-2">
        <span className="h-px w-6 bg-mint/60" />
        {eyebrow}
      </span>}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-fog leading-[1.1]">
        {heading}
      </h2>
      {sub && <p className="text-sage text-base md:text-lg leading-relaxed">{sub}</p>}
    </Reveal>
  );
}
