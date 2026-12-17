import type { ReactNode } from "react";

export function SectionHead({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="shead">
      <h2 className="shead__t">{title}</h2>
      {aside && <div className="shead__aside">{aside}</div>}
    </div>
  );
}
