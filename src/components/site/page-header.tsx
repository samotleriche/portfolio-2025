import { ReactNode } from "react";
import RevealHeading from "@/components/site/heading-reveal";

export default function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header>
      <RevealHeading
        text={title}
        className="max-w-[14ch] font-display text-[clamp(2.9rem,8.4vw,8.5rem)]"
      />
      {children ? (
        <div className="mt-8 max-w-xl text-xl leading-snug text-muted">
          {children}
        </div>
      ) : null}
    </header>
  );
}
