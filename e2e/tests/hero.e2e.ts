import { expect, test } from "@playwright/test";

test.describe("Hero — apresentação inicial", () => {
  test("mostra nome, cargo e stack principal", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#topo");

    await expect(
      hero.getByRole("heading", { level: 1, name: /Moisés Neto\./ }),
    ).toBeVisible();
    await expect(hero.getByText("Engenheiro de Software.")).toBeVisible();
    await expect(
      hero.getByText("TypeScript, React, Next.js, React Native e Node.js"),
    ).toBeVisible();
  });

  test("leva aos projetos e baixa o currículo", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");
    const hero = page.locator("#topo");

    await expect(
      hero.getByRole("link", { name: "Ver projetos" }),
    ).toHaveAttribute("href", "#carreira");
    await expect(
      hero.getByRole("link", { name: "Baixar currículo" }),
    ).toHaveAttribute("href", "/moises-neto-curriculo.pdf");
  });

  test("lista as tecnologias do marquee", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");

    const logos = page.getByRole("list", { name: "Trabalho com" });
    await expect(logos.getByText("TypeScript")).toBeVisible();
    await expect(logos.getByText("PostgreSQL")).toBeVisible();
  });
});
