import Image from "next/image";
import { brands, type Brand } from "@/lib/brands";

/**
 * The logo wall.
 *
 * Every logo is the brand's own file, so they arrive at different aspect
 * ratios. Each one is given the same box and told to fit inside it, which keeps
 * the row rhythm even without stretching anyone's mark.
 *
 * A brand with no logo file falls back to its name set in the display face.
 * That is deliberate: a wordmark is honest, a stand-in image is not.
 */
export function BrandWall() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {brands.map((brand) => (
        <li key={brand.slug}>
          <BrandTile brand={brand} />
        </li>
      ))}
    </ul>
  );
}

function BrandTile({ brand }: { brand: Brand }) {
  const inner = (
    <>
      {brand.result && (
        <span className="absolute right-2.5 top-2.5 rounded-lg bg-accent/10 px-2 py-0.5 text-[10.5px] font-semibold text-accent">
          {brand.result}
        </span>
      )}

      <span className="flex h-11 items-center justify-center">
        {brand.logo ? (
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            width={300}
            height={88}
            // Only the box is fixed; the mark keeps its own proportions.
            className="max-h-9 w-auto max-w-[75%] object-contain"
          />
        ) : (
          <span className="font-display text-[19px] font-extrabold tracking-[-0.03em]">
            {brand.name}
          </span>
        )}
      </span>

      <span className="mt-3 block text-[11.5px] leading-snug text-faint">{brand.kind}</span>
    </>
  );

  const shell =
    "relative flex h-full flex-col justify-center rounded-xl bg-surface p-4 shadow-[var(--lift)] text-center transition-all duration-200";

  if (!brand.url) {
    return <div className={shell}>{inner}</div>;
  }

  return (
    <a
      href={brand.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={`${shell} hover:-translate-y-0.5 hover:shadow-[var(--lift-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {inner}
    </a>
  );
}
