import Image, { type ImageProps } from "next/image";
import Link from "@/components/ui/link";
import { createElement, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { LayoutChild, LayoutNode } from "@/types/page";

const ATTR_NAMES: Record<string, string> = {
  for: "htmlFor",
  tabindex: "tabIndex",
  colspan: "colSpan",
  rowspan: "rowSpan",
  autocomplete: "autoComplete",
  maxlength: "maxLength",
  readonly: "readOnly",
  novalidate: "noValidate",
  checked: "defaultChecked",
  value: "defaultValue",
};
const VOID = new Set(["br", "img", "input", "hr"]);

function parseStyle(css: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const part of css.split(";")) {
    const at = part.indexOf(":");
    if (at < 0) continue;
    const key = part.slice(0, at).trim();
    const value = part.slice(at + 1).trim();
    if (!key || !value) continue;
    out[key.startsWith("--") ? key : key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] =
      value;
  }
  return out as CSSProperties;
}

// React props for an element node, without the `href` of links (handled by the caller)
function propsOf(node: LayoutNode, skip: string[] = []): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  if (node.c) props.className = node.c;
  for (const [name, value] of Object.entries(node.a ?? {})) {
    if (skip.includes(name)) continue;
    if (name === "style" && typeof value === "string") props.style = parseStyle(value);
    else props[ATTR_NAMES[name] ?? name] = value;
  }
  return props;
}

function renderChild(child: LayoutChild, key: number): ReactNode {
  if (typeof child === "string") return child;
  return <LayoutRenderer key={key} node={child} />;
}

function dataAttributes(node: LayoutNode) {
  return Object.fromEntries(Object.entries(node.a ?? {}).filter(([k]) => k.startsWith("data-")));
}

// Renders a stored element tree
export const LayoutRenderer = ({ node }: { node: LayoutNode }) => {
  const kids = (node.k ?? []).map(renderChild);

  if (node.t === "Button") {
    const shared = {
      variant: node.variant,
      size: node.size,
      arrow: node.arrow,
      className: node.c,
      ...dataAttributes(node),
    };
    if (node.href !== undefined) {
      return (
        <Button {...shared} href={node.href}>
          {kids}
        </Button>
      );
    }
    return (
      <Button {...shared} type={node.type === "submit" ? "submit" : "button"}>
        {kids}
      </Button>
    );
  }

  if (node.t === "svg") {
    const attrs: Record<string, string> = {};
    for (const [name, value] of Object.entries(node.a ?? {})) {
      if (typeof value !== "string") continue;
      attrs[
        name.startsWith("aria-") || name.startsWith("data-")
          ? name
          : name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
      ] = value;
    }
    return (
      <svg
        {...attrs}
        className={node.c}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: node.svg ?? "" }}
      />
    );
  }

  const href = node.a?.href;
  if (node.t === "a" && typeof href === "string" && href.startsWith("/")) {
    return (
      <Link href={href} {...propsOf(node, ["href"])}>
        {kids}
      </Link>
    );
  }

  // the stored layouts only hold round faces, up to 240px, sized by their stylesheet
  if (node.t === "img")
    return (
      <Image alt="" width={240} height={240} {...(propsOf(node) as Pick<ImageProps, "src">)} />
    );

  const props = propsOf(node);
  return VOID.has(node.t) ? createElement(node.t, props) : createElement(node.t, props, ...kids);
};
