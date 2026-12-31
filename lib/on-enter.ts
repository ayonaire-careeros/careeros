type Enter = (shown: HTMLElement[]) => void;

interface Line {
  watch: IntersectionObserver;
  waiting: Map<Element, Set<Enter>>;
}

// one observer for each start line, shared by everything that waits on it
const lines = new Map<string, Line>();

function lineAt(rootMargin: string): Line {
  const known = lines.get(rootMargin);
  if (known) return known;
  const waiting: Line["waiting"] = new Map();
  const watch = new IntersectionObserver(
    (entries) => {
      const due = new Map<Enter, HTMLElement[]>();
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        waiting.get(target)?.forEach((enter) => {
          due.set(enter, [...(due.get(enter) ?? []), target as HTMLElement]);
        });
        waiting.delete(target);
        watch.unobserve(target);
      });
      due.forEach((shown, enter) => enter(shown));
    },
    { rootMargin },
  );
  const line = { watch, waiting };
  lines.set(rootMargin, line);
  return line;
}

// Calls `enter` once for each element as it scrolls into view, so nothing has to be measured
// while the page scrolls. `at` is the line it has to pass (0.88 = 88% down the screen), `offset`
// is how far it is still pushed down by its own entrance. Anything already above counts too.
export function onEnter(
  targets: Element[],
  { at, offset = 0 }: { at: number; offset?: number },
  enter: Enter,
): () => void {
  const below = Math.max(0, Math.round(window.innerHeight * (1 - at)) - offset);
  const { watch, waiting } = lineAt(`100000px 0px -${below}px 0px`);
  targets.forEach((el) => {
    waiting.set(el, (waiting.get(el) ?? new Set()).add(enter));
    watch.observe(el);
  });
  return () =>
    targets.forEach((el) => {
      const queue = waiting.get(el);
      if (!queue?.delete(enter) || queue.size) return;
      waiting.delete(el);
      watch.unobserve(el);
    });
}
