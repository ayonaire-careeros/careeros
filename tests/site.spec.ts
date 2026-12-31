import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/jobs",
  "/find-talent",
  "/companies",
  "/get-started",
  "/projects",
  "/freelancers/amina-bello",
  "/app/employer",
  "/app/employer/jobs",
  "/app/freelancer",
  "/app/freelancer/jobs",
];

for (const path of PAGES) {
  test(`no horizontal overflow or console errors on ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("home page has the hero heading", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hire the right people");
});

test("unknown route shows the 404 page", async ({ page }) => {
  const res = await page.goto("/definitely-not-a-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page could not be found" })).toBeVisible();
});

test("robots and sitemap are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("/freelancers/amina-bello");
});

test("freelancer profile: hire dialog validates then sends", async ({ page }) => {
  await page.goto("/freelancers/amina-bello");
  await page.getByRole("button", { name: "Hire", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Send offer" }).click();
  await expect(dialog.getByText("Add a contract title.")).toBeVisible();
  await dialog.getByLabel("Contract title").fill("Onboarding redesign");
  await dialog.getByRole("button", { name: "Send offer" }).click();
  await expect(page.getByText("Offer sent to Amina")).toBeVisible();
});

test("employer dashboard: nested route navigation", async ({ page, isMobile }) => {
  await page.goto("/app/employer");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("link", { name: /My Jobs/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/app\/employer\/jobs$/);
});
