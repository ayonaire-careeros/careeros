// Data model for the miniature product screens shown on the workforce management pages

export interface MockAvatar {
  initials: string;
  color: string;
}

export type PillTone = "g" | "y" | "n" | "r";

export interface MockPill {
  text: string;
  tone: PillTone;
}

export type MockWidget =
  | { kind: "text"; tag: "h3" | "p"; text: string }
  | { kind: "kpis"; items: { label: string; value: string; delta: string }[] }
  | {
      kind: "list";
      rows: (MockAvatar & {
        title: string;
        sub: string;
        pill: MockPill | null;
        // figure at the end of the row, with a small bar when it is a share
        amount?: string;
        progress?: number;
      })[];
    }
  | { kind: "stages"; steps: { label: string; state: "done" | "on" | "todo" }[] }
  | { kind: "lines"; rows: { label: string; value: string; total: boolean }[] }
  | { kind: "bars"; items: { label: string; value: string; percent: number }[] }
  | { kind: "greet"; title: string; sub: string }
  | { kind: "quick"; items: string[] }
  | { kind: "chips"; items: string[] }
  | {
      kind: "okr";
      title: string;
      sub: string;
      percent: number | null;
      active: boolean;
      indent: number;
    }
  | { kind: "chart"; cols: { label: string; height: number }[] }
  | {
      kind: "org";
      top: MockAvatar & { name: string; role: string };
      reports: (MockAvatar & { name: string; role: string })[];
    }
  | { kind: "checklist"; items: { text: string; done: boolean }[] }
  | {
      kind: "schedule";
      days: string[];
      rows: (MockAvatar & { name: string; cells: { shift: number; text: string }[] })[];
    }
  | {
      kind: "table";
      head: string[];
      rows: { text: string; avatar: MockAvatar | null; bold: boolean }[][];
    }
  | { kind: "feed"; items: (MockAvatar & { title: string; sub: string })[] }
  | { kind: "phone"; widgets: MockWidget[] }
  | { kind: "phoneHead"; small: string; value: string; text: string }
  | {
      kind: "board";
      columns: {
        title: string;
        count: string;
        cards: {
          title: string;
          avatar?: MockAvatar;
          pill: MockPill | null;
          date: string;
        }[];
      }[];
    }
  | { kind: "form"; fields: { label: string; value: string }[]; button: string }
  | { kind: "button"; text: string }
  | {
      kind: "fx";
      send: { label: string; value: string; currency: string };
      rate: string;
      rateNote: string;
      get: { label: string; value: string };
      lines?: { label: string; value: string }[];
      note?: string;
    }
  | { kind: "progress"; label: string; percent: number; value: string }
  | ({ kind: "profile"; name: string; sub: string } & MockAvatar)
  | {
      kind: "gantt";
      months: string[];
      rows: { label: string; left: number; width: number }[];
    }
  | { kind: "docs"; items: { label: string; state: string }[] }
  | {
      kind: "chat";
      messages: (MockAvatar & { name: string; text: string; me: boolean })[];
    };

export interface MockApp {
  title: string;
  badge: string;
  flat: boolean;
  tabs: string[];
  // One list of widgets per tab (a single list when there are no tabs)
  panes: MockWidget[][];
}
