import { expect, test } from "@playwright/test";

test.describe("Contato", () => {
  test("oferece e-mail, LinkedIn e currículo", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");
    const section = page.locator("#contato");

    await expect(
      section.getByRole("heading", { name: "Vaga ou projeto? Fale comigo." }),
    ).toBeVisible();
    await expect(
      section.getByRole("link", { name: "Enviar e-mail" }),
    ).toHaveAttribute("href", /^mailto:/);
    await expect(
      section.getByRole("link", { name: "LinkedIn", exact: true }),
    ).toBeVisible();
    await expect(
      section.getByRole("link", { name: "Baixar currículo" }),
    ).toHaveAttribute("download", /\.pdf$/);
  });
});
