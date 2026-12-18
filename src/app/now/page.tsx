import type { Metadata } from "next";
import PageHeader from "@/components/site/page-header";
import { now } from "@/lib/site";

export const metadata: Metadata = {
  title: "Current Projects",
  description: "Current technical and professional work by Tomas Leriche.",
};

export default function NowPage() {
  return (
    <div className="w-section py-16 md:py-24">
      <PageHeader eyebrow={`Updated ${now.updated}`} title="Current Projects">
        The technical and professional work I am focused on right now.
      </PageHeader>

      <ul className="mt-14 max-w-2xl">
        {now.items.map((item) => (
          <li key={item.label} className="border-t border-line py-7">
            <p className="text-sm text-accent">{item.label}</p>
            <p className="mt-2 text-lg leading-relaxed text-ink">{item.text}</p>
          </li>
        ))}
      </ul>

    </div>
  );
}
