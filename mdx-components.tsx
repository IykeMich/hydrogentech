import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";

const components: MDXComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className="mt-20 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl"
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-16 font-display text-3xl leading-[1.1] tracking-[-0.012em] text-foreground sm:text-4xl"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-12 font-display text-2xl leading-snug text-foreground sm:text-3xl"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mt-7 text-base leading-[1.75] text-muted-strong sm:text-lg" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-12 border-l border-border-strong pl-6 font-display text-xl italic leading-snug text-foreground sm:text-2xl"
      {...props}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="mt-8 list-none space-y-3 text-base leading-relaxed text-muted-strong sm:text-lg [&>li]:relative [&>li]:pl-7 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-3 [&>li]:before:block [&>li]:before:h-px [&>li]:before:w-4 [&>li]:before:bg-border-strong"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="mt-8 list-decimal space-y-3 pl-6 text-base leading-relaxed text-muted-strong marker:font-mono marker:text-[11px] marker:uppercase marker:tracking-[0.18em] marker:text-muted sm:text-lg"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li {...props} />,
  a: ({ href, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = href?.startsWith("http") || href?.startsWith("mailto:");
    const className =
      "text-foreground underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-foreground";
    if (!href || isExternal) {
      return (
        <a
          href={href}
          className={className}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          {...props}
        />
      );
    }
    return <Link href={href} className={className} {...props} />;
  },
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded-[2px] border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.92em] text-foreground"
      {...props}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="my-10 overflow-x-auto rounded-[2px] border border-border bg-surface p-6 font-mono text-sm leading-relaxed text-foreground [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  ),
  hr: () => (
    <div className="my-16 flex justify-center">
      <span aria-hidden className="block h-px w-12 bg-border-strong" />
    </div>
  ),
  em: (props: ComponentPropsWithoutRef<"em">) => (
    <em className="text-foreground" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-medium text-foreground" {...props} />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-10 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      className="border-b border-border-strong py-3 pr-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td className="border-b border-border py-3 pr-6 align-top text-foreground" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
