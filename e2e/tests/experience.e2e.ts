import { expect, test } from "@playwright/test";

test.describe("Experiência — etapas no cargo", () => {
  test("começa na etapa atual e troca ao clicar", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");
    const section = page.locator("#experiencia");

    await expect(section.getByText("Grupo Click IP")).toBeVisible();
    await expect(
      section.getByRole("tab", { name: /Engenheiro de Software/ }),
    ).toHaveAttribute("aria-selected", "true");

    await section.getByRole("tab", { name: /Tech Lead \(temporário\)/ }).click();

    await expect(
      section.getByRole("tabpanel").getByText(/Liderança técnica/),
    ).toBeVisible();
  });
});
