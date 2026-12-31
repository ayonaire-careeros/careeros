// Public origin of the site
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Cavaliers OS";
export const SITE_DESCRIPTION =
  "Hire vetted talent, find freelance work and manage your team in one place.";

// Routes that have their own page file, not a templated slug
export const STATIC_ROUTES = [
  "/",
  "/companies",
  "/find-talent",
  "/get-started",
  "/jobs",
  "/projects",
];
