"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ProjectTabs({
  tabs,
}: {
  tabs: Array<{ id: string; label: string; content: ReactNode }>;
}) {
  const [active, setActive] = useState(tabs[0]?.id);
  const base = useId();

  return (
    <div>
      <div
        role="tablist"
        className="inline-flex rounded-full border border-cream/15 bg-cream/[0.03] p-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`${base}-tab-${tab.id}`}
            role="tab"
            type="button"
            aria-selected={active === tab.id}
            aria-controls={`${base}-panel-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={cn(
              "min-h-[42px] rounded-full px-5 font-sans text-[14px] transition duration-200",
              active === tab.id ? "bg-cream text-navy" : "text-cream/65 hover:text-cream",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`${base}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${tab.id}`}
          hidden={active !== tab.id}
          className="mt-6"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
