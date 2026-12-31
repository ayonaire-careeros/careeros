// The design treats any rounded, filled or bordered box of a sensible size as a card
export function isCard(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  if (!/^(DIV|ARTICLE|LI|A|FIGURE)$/.test(el.tagName)) return false;
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  if (width < 130 || width > 1320 || height < 80 || height > 760) return false;
  const style = getComputedStyle(el);
  if (parseFloat(style.borderTopLeftRadius) < 12 || style.display.startsWith("inline"))
    return false;
  // Floating and already animated boxes keep their own motion
  if (style.animationName !== "none" || style.position === "fixed") return false;
  const background =
    style.backgroundImage !== "none" || !/rgba\(.*,\s*0\)$|transparent/.test(style.backgroundColor);
  const visible = background || parseFloat(style.borderTopWidth) > 0 || style.boxShadow !== "none";
  return visible && !el.querySelector("input, textarea, select, section");
}
