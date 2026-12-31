"use client";

import * as RadixTabs from "@/components/ui/tab-parts";
import { cn } from "@/lib/utils";
import type { MockApp as MockAppData } from "@/types/mock";
import { MockWidgetView } from "./mock-widgets";

function Chrome({ app, children }: { app: MockAppData; children: React.ReactNode }) {
  return (
    <div
      className={cn("mock", app.flat && "mock-flat")}
      role="group"
      aria-label={`${app.title} preview`}
    >
      <div className="mock-top" aria-hidden="true">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        {app.title && <em className="mock-title not-italic">{app.title}</em>}
        {app.badge && <small className="mock-badge">{app.badge}</small>}
      </div>
      <div className="mock-main">
        <div className="mock-side" aria-hidden="true">
          <span className="mock-logo" />
          <i className="mock-nav mock-nav-on" />
          <i className="mock-nav" />
          <i className="mock-nav" />
          <i className="mock-nav" />
          <i className="mock-nav" />
        </div>
        <div className="mock-content">{children}</div>
      </div>
    </div>
  );
}

function Pane({ widgets }: { widgets: MockAppData["panes"][number] }) {
  return (
    <div className="mock-pane mock-stack">
      {widgets.map((w, i) => (
        <MockWidgetView key={i} w={w} />
      ))}
    </div>
  );
}

// A pretend product window with tabs
export const MockApp = ({ app }: { app: MockAppData }) => {
  if (app.tabs.length < 2) {
    return (
      <Chrome app={app}>
        <Pane widgets={app.panes[0] ?? []} />
      </Chrome>
    );
  }
  return (
    <Chrome app={app}>
      <RadixTabs.Root defaultValue="0">
        <RadixTabs.List className="mock-tabs" aria-label={`${app.title} sections`}>
          {app.tabs.map((t, i) => (
            <RadixTabs.Trigger key={t} value={String(i)} className="mock-tab">
              {t}
            </RadixTabs.Trigger>
          ))}
        </RadixTabs.List>
        {app.panes.map((widgets, i) => (
          <RadixTabs.Content key={i} value={String(i)} className="outline-none">
            <Pane widgets={widgets} />
          </RadixTabs.Content>
        ))}
      </RadixTabs.Root>
    </Chrome>
  );
};
