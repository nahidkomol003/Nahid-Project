import Image from "next/image";
import type { WorkItem } from "@/lib/work";

export function WorkCard({ item, priority = false }: { item: WorkItem; priority?: boolean }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col"
    >
      <div className="overflow-hidden rounded-lg border border-line bg-sunk">
        <Image
          src={item.image}
          alt={`${item.brand}: ${item.title}`}
          width={1200}
          height={630}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[1200/630] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="label mt-4 flex items-center gap-2">
        <span className="text-accent">{item.brand}</span>
        <span aria-hidden="true">/</span>
        <span>{item.kind}</span>
      </div>

      <h3 className="mt-2 text-[15.5px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
        {item.title}
        <span
          aria-hidden="true"
          className="ml-1 inline-block text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
        >
          ↗
        </span>
      </h3>
    </a>
  );
}

/**
 * Archive card. The weDevs archive carries only a title, a link and a preview,
 * so it gets a lighter card than WorkCard rather than faking a brand and kind.
 */
export function ArchiveCard({
  item,
}: {
  item: { title: string; url: string; image?: string };
}) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col"
    >
      <div className="overflow-hidden rounded-lg border border-line bg-sunk">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.title}
            width={1200}
            height={630}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="aspect-[1200/630] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="aspect-[1200/630] w-full" />
        )}
      </div>

      <h3 className="mt-3.5 text-[14.5px] font-medium leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
        {item.title}
        <span
          aria-hidden="true"
          className="ml-1 inline-block text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
        >
          ↗
        </span>
      </h3>
    </a>
  );
}
