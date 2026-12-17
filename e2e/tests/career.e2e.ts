import { expect, test } from "@playwright/test";

test.describe("Carreira — projetos ao longo da carreira", () => {
  test("carrossel avança e volta pelas setas", async ({ page, isMobile }) => {
    test.skip(isMobile, "layout de desktop");
    await page.goto("/");
    const section = page.locator("#carreira");
    const previous = section.getByRole("button", { name: "Anterior" });
    const next = section.getByRole("button", { name: "Próximo" });

    await expect(
      section.getByRole("heading", { name: "Chatbots e atendimento" }),
    ).toBeVisible();
    await expect(previous).toBeDisabled();

    await next.click();
    await expect(previous).toBeEnabled();
  });

  test("acordeão no celular abre as decisões técnicas", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const section = page.locator("#carreira");

    const item = section.getByRole("button", { name: /^CRMs/ });
    await expect(item).toHaveAttribute("aria-expanded", "false");

    await item.click();
    await expect(item).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.locator("#carreira-crm").getByText(/Gestão de leads, equipes/),
    ).toBeVisible();
  });
});
