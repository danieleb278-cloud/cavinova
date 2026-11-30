import { references, type ReferenceId } from "@/lib/references";

function revealReference(id: string) {
  const target = document.getElementById(id);
  const details = target?.closest("details");
  if (details) details.open = true;
}

function referenceNumber(id: ReferenceId, order?: readonly ReferenceId[]) {
  return order ? order.indexOf(id) + 1 : references[id].number;
}

type CitationProps = {
  ids: readonly ReferenceId[];
  order?: readonly ReferenceId[];
};

export function Cite({ ids, order }: CitationProps) {
  return (
    <sup className="ml-1 inline-flex align-super text-xs font-semibold">
      {ids.map((id, index) => {
        const number = referenceNumber(id, order);
        const target = `reference-${id}`;
        return (
          <span key={id} className="inline-flex items-baseline">
            {index > 0 && (
              <span aria-hidden className="ml-px">
                ,&nbsp;
              </span>
            )}
            <a
              href={`#${target}`}
              onClick={() => revealReference(target)}
              aria-label={`Go to reference ${number}`}
              className="rounded-sm underline decoration-primary underline-offset-2 focus-visible:outline-2"
            >
              {order ? number : `[${number}]`}
            </a>
          </span>
        );
      })}
    </sup>
  );
}

export function ReferencesLink() {
  return (
    <a
      href="#page-references"
      onClick={() => revealReference("page-references")}
      className="inline-flex min-h-11 items-center font-semibold underline decoration-primary underline-offset-4 sm:ml-5"
    >
      View sources
    </a>
  );
}

export function References({ ids, order }: CitationProps) {
  return (
    <section aria-label="References" className="mx-auto max-w-7xl px-4 py-8">
      <details id="page-references" className="scroll-mt-28 border-t">
        <summary className="min-h-11 cursor-pointer py-3 font-serif text-2xl">References</summary>
        <ol className="space-y-3 pb-3 leading-relaxed text-muted-foreground">
          {ids.map((id) => (
            <li key={id} id={`reference-${id}`} tabIndex={-1} className="scroll-mt-28">
              <a
                href={references[id].url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-primary underline-offset-2"
              >
                {order ? `${referenceNumber(id, order)}.` : `[${references[id].number}]`}{" "}
                {references[id].label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
