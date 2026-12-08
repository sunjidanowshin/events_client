export default function SectionHeading({ eyebrow, title, text, align = "center", level = 2 }) {
  const centered = align !== "left";
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div className={`flex max-w-2xl flex-col ${centered ? "mx-auto items-center text-center" : "items-start text-left"}`}>
      {eyebrow ? (
        <span className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          {eyebrow}
        </span>
      ) : null}
      <Heading className="text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
        {title}
      </Heading>
      <div className="mt-3 h-1 w-14 rounded-full bg-primary" />
      {text ? (
        <p className="mt-4 text-base leading-7 text-base-content/65">{text}</p>
      ) : null}
    </div>
  );
}
