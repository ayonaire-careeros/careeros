"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

const TabsContext = createContext<{
  id: string;
  value: string;
  select: (value: string) => void;
} | null>(null);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) throw new Error("Tab parts must sit inside <Root>");
  return context;
};

interface RootProps extends HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  // accepted so the list can be laid out as a column
  orientation?: "horizontal" | "vertical";
  children: ReactNode;
}

export const Root = ({
  defaultValue = "",
  value,
  onValueChange,
  orientation,
  children,
  ...props
}: RootProps) => {
  const id = useId();
  const [own, setOwn] = useState(defaultValue);
  const select = (next: string) => {
    setOwn(next);
    onValueChange?.(next);
  };
  return (
    <TabsContext.Provider value={{ id, value: value ?? own, select }}>
      <div data-orientation={orientation} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

// arrow keys move between the tabs
const onArrow = (e: KeyboardEvent<HTMLDivElement>) => {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!step) return;
  const tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
  if (i < 0) return;
  e.preventDefault();
  const next = tabs[(i + step + tabs.length) % tabs.length];
  next.focus();
  next.click();
};

export const List = (props: HTMLAttributes<HTMLDivElement>) => (
  <div role="tablist" onKeyDown={onArrow} {...props} />
);

export const Trigger = ({
  value,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { value: string }) => {
  const tabs = useTabs();
  const active = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.id}-tab-${value}`}
      aria-controls={`${tabs.id}-panel-${value}`}
      aria-selected={active}
      data-state={active ? "active" : "inactive"}
      tabIndex={active ? 0 : -1}
      onClick={() => tabs.select(value)}
      {...props}
    />
  );
};

export const Content = ({
  value,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { value: string }) => {
  const tabs = useTabs();
  const active = tabs.value === value;
  return (
    <div
      role="tabpanel"
      id={`${tabs.id}-panel-${value}`}
      aria-labelledby={`${tabs.id}-tab-${value}`}
      data-state={active ? "active" : "inactive"}
      hidden={!active}
      {...props}
    >
      {active && children}
    </div>
  );
};
