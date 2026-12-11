import { test, expect } from "@playwright/test";

const JOBS = [
  "FyrKode Software Studio",
  "Booz Allen Hamilton",
  "Altvia Solutions",
];

test.describe("Work Experience section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders the section heading", async ({ page }) => {
    const section = page.getByTestId("experience-section");
    await expect(section).toBeVisible();
    await expect(section.getByRole("heading", { level: 2 })).toContainText(
      "Experience",
    );
  });

  test("shows all three jobs via carousel navigation", async ({ page }) => {
    const section = page.getByTestId("experience-section");
    const next = page.getByRole("button", { name: "Next job" });
    await expect(section).toContainText(JOBS[0]);
    await next.click();
    await expect(section).toContainText(JOBS[1]);
    await next.click();
    await expect(section).toContainText(JOBS[2]);
  });

  test("active logo card links to the company site and follows navigation", async ({
    page,
  }) => {
    const section = page.getByTestId("experience-section");
    const cardLink = section.getByRole("link", { name: /Visit .* website/ });
    await expect(cardLink).toHaveCount(1);
    await expect(cardLink).toHaveAttribute("href", "https://fyrkode.com/");
    await expect(cardLink).toHaveAttribute("target", "_blank");
    await expect(cardLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(
      section.getByRole("link", { name: JOBS[0], exact: true }),
    ).toHaveAttribute("href", "https://fyrkode.com/");

    await page.getByRole("button", { name: "Next job" }).click();
    await expect(cardLink).toHaveAttribute("href", "https://www.boozallen.com/");
  });

  test("shows the education subheading and Turing School entry", async ({
    page,
  }) => {
    const section = page.getByTestId("experience-section");
    await expect(section).toContainText("Education");
    await expect(section).toContainText("Turing School of Software");
    await expect(section).toContainText("Certified Backend Software Developer");
  });

  test("resume CTA renders the heading", async ({ page }) => {
    const cta = page.getByTestId("resume-cta");
    await expect(cta).toContainText("Get My Resume");
  });

  test("resume link has correct href and opens in a new tab", async ({
    page,
  }) => {
    const link = page
      .getByTestId("resume-cta")
      .getByRole("link", { name: /Nico Rithner's Resume/i });
    await expect(link).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/1iPixGsLv2gI243FcHbFkPHR6r6_6wzhq/view?usp=sharing",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
