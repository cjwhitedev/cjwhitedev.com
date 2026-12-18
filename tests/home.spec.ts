import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "playwright/test";
import { RESUME } from "@/app/shared-content";

for (const colorScheme of ["light", "dark"] as const) {
  test(`has no accessibility, layout or console errors in ${colorScheme} mode`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.emulateMedia({ colorScheme });
    await page.goto("/");

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("navigates to a section and closes the mobile menu", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  const link = nav.getByRole("link", { name: "My work" });

  if (isMobile) {
    await expect(link).toBeHidden();
    await nav.getByRole("button", { name: "Menu" }).tap();
  }
  await link.click();

  await expect(page).toHaveURL("/#work");
  await expect(
    page.getByRole("heading", { name: "Selected work" }),
  ).toBeInViewport();
  if (isMobile) await expect(link).toBeHidden();
});

test("shows links in a row when the screen widens with the menu open", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("button", { name: "Menu" }).click();
  await page.setViewportSize({ width: 844, height: 390 });

  const tops = await nav
    .getByRole("link")
    .evaluateAll((links) =>
      links.map((link) => link.getBoundingClientRect().top),
    );
  expect(tops.length).toBeGreaterThan(1);
  expect(new Set(tops).size).toBe(1);
});

test("links to sections and a résumé that exist", async ({ page, request }) => {
  await page.goto("/");

  const hrefs = await page
    .locator('a[href*="#"]')
    .evaluateAll((links) =>
      links.map((link) => (link as HTMLAnchorElement).hash),
    );
  expect(hrefs).not.toHaveLength(0);
  for (const href of new Set(hrefs)) {
    await expect(page.locator(href)).toBeAttached();
  }

  await expect(page.locator(`a[href="${RESUME}"]`)).not.toHaveCount(0);
  const resume = await request.get(RESUME);
  expect(resume.headers()["content-type"]).toContain("application/pdf");
});
