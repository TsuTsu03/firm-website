import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: Props) {
  const isCenter = align === "center";
  return (
    <Reveal
      className={`flex flex-col ${isCenter ? "items-center text-center" : "items-start"}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${light ? "eyebrow--light" : ""}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`display ${eyebrow ? "mt-4" : ""} text-[2.1rem] leading-[0.95] sm:text-5xl lg:text-[3.4rem] ${
          light ? "text-white" : "text-charcoal"
        } ${isCenter ? "max-w-3xl" : "max-w-2xl"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? "text-concrete/80" : "text-steel"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
