/**
 * Photo — renders photography as a CSS background so a missing/blocked remote
 * image degrades to an intentional charcoal→navy slab instead of a broken icon.
 * The optional overlay gradient bakes in the "dark overlay" treatment.
 */
type Props = {
  src: string;
  className?: string;
  overlay?: "none" | "soft" | "strong" | "bottom";
  children?: React.ReactNode;
  rounded?: boolean;
};

const overlays: Record<string, string> = {
  none: "",
  soft: "linear-gradient(180deg, rgba(15,20,24,0.30), rgba(15,20,24,0.45)), ",
  strong:
    "linear-gradient(180deg, rgba(15,20,24,0.55), rgba(20,27,33,0.78)), ",
  bottom:
    "linear-gradient(180deg, rgba(15,20,24,0.05) 40%, rgba(15,20,24,0.85) 100%), ",
};

export function Photo({
  src,
  className = "",
  overlay = "soft",
  children,
  rounded = false,
}: Props) {
  return (
    <div
      className={`relative bg-charcoal bg-cover bg-center ${
        rounded ? "rounded-lg" : ""
      } ${className}`}
      style={{
        backgroundImage: `${overlays[overlay]}url('${src}')`,
      }}
    >
      {children}
    </div>
  );
}
