import type { NextConfig } from "next";

// Old static-site project pages that now live under /projects/[slug]
const projectSlugs = [
  "ai-customer-support-agent",
  "cicd-cloud-deployment",
  "cloud-recommendation-system",
  "computer-vision-inspection",
  "customer-churn-analytics",
  "enterprise-document-intelligence",
  "fintech-data-pipeline",
  "job-board-platform",
  "multi-agent-business-automation",
  "predictive-analytics-platform",
  "retail-sales-bi-dashboard",
  "security-log-monitoring",
];

const apiOrigin = process.env.NEXT_PUBLIC_API_BASE_URL
  ? new URL(process.env.NEXT_PUBLIC_API_BASE_URL).origin
  : "";

// Security headers sent with every response
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js inlines its bootstrap scripts into static pages; dev mode also needs eval
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      `connect-src 'self' ${apiOrigin}`.trim(),
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  reactStrictMode: true,
  // Security: never leak the framework version in response headers
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      ...projectSlugs.flatMap((slug) => [
        { source: `/project-${slug}.html`, destination: `/projects/${slug}`, permanent: true },
        { source: `/project-${slug}`, destination: `/projects/${slug}`, permanent: true },
      ]),
      { source: "/index.html", destination: "/", permanent: true },
      // The old profile page took the freelancer as ?id=
      {
        source: "/freelancer.html",
        has: [{ type: "query", key: "id", value: "(?<id>[a-z0-9-]+)" }],
        destination: "/freelancers/:id",
        permanent: true,
      },
      { source: "/freelancer.html", destination: "/freelancer", permanent: true },
      {
        source: "/freelancer",
        has: [{ type: "query", key: "id", value: "(?<id>[a-z0-9-]+)" }],
        destination: "/freelancers/:id",
        permanent: true,
      },
      // Dashboards moved from one page with hash tabs to nested routes
      { source: "/app-employer.html", destination: "/app/employer", permanent: true },
      { source: "/app-freelancer.html", destination: "/app/freelancer", permanent: true },
      { source: "/app-employer", destination: "/app/employer", permanent: true },
      { source: "/app-freelancer", destination: "/app/freelancer", permanent: true },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
