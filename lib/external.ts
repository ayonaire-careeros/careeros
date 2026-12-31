// True for absolute http(s) links that leave the site
export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
