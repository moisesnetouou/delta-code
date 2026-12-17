import { expect, test } from "@playwright/test";

test.describe("Stack — tecnologias por área", () => {
  test("mostra os cinco grupos", async ({ page }) => {
    await page.goto("/");
    const groups = page.getByRole("list", { name: "Tecnologias por área" });

    for (const name of [
      "Front-end",
      "Back-end",
      "Qualidade",
      "Infra e observabilidade",
      "IA",
    ]) {
      await expect(groups.getByRole("heading", { name, exact: true })).toBeVisible();
    }
  });

  test("marca as ferramentas em uso hoje", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");
    const section = page.locator("#stack");

    await expect(
      section.getByRole("heading", { name: "Meu ambiente" }),
    ).toBeVisible();
    await expect(section.getByText("uso hoje", { exact: true })).toHaveCount(2);
  });
});
