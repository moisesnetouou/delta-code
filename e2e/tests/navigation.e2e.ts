import { expect, test } from "@playwright/test";

test.describe("Navegação", () => {
  test("links do menu apontam para as seções", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Principal" });

    for (const [name, href] of [
      ["Carreira", "#carreira"],
      ["Experiência", "#experiencia"],
      ["Projeto pessoal", "#projetos"],
      ["Stack", "#stack"],
      ["Contato", "#contato"],
    ]) {
      await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute(
        "href",
        href,
      );
    }
  });

  test("troca o idioma para inglês", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "EN", exact: true }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { level: 2, name: "Projects across my career" }),
    ).toBeVisible();
  });

  test("abre o menu sanduíche no tablet", async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 1100 });
    await page.goto("/");

    await page.getByRole("button", { name: "Abrir menu" }).click();
    const menu = page.getByRole("list", { name: "Seções" });
    await expect(menu.getByRole("link", { name: "Stack" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("mostra a barra de abas no celular", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const tabs = page.getByRole("navigation", { name: "Seções" });
    await expect(tabs.getByRole("link", { name: "Início" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    await tabs.getByRole("link", { name: "Stack" }).click();
    await expect(page.locator("#stack")).toBeInViewport();
  });
});
