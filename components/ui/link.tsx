"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

// next/link watches every link while the page scrolls so it can load pages early. With about
// 250 links a page that costs phones frames, so a page is loaded once its link is pointed at.
export default function Link({
  onPointerEnter,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "prefetch">) {
  const [pointed, setPointed] = useState(false);
  return (
    <NextLink
      {...props}
      prefetch={pointed ? null : false}
      onPointerEnter={(e) => {
        setPointed(true);
        onPointerEnter?.(e);
      }}
    />
  );
}
