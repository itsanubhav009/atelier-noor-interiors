import { expect, test } from "@playwright/test"

test("root redirects to English; footer is honest; site is noindex", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveURL(/\/en$/)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rooms that hold the light.")
  await expect(page.getByText("Atelier Noor is a Boolean Works product")).toBeVisible()
  await expect(page.getByText("Business details shown are sample content.")).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/)
})

test("one tap switches to Arabic and mirrors the layout", async ({ page }) => {
  await page.goto("/en/projects")
  await page.getByTestId("locale-switch").click()
  await expect(page).toHaveURL(/\/ar\/projects/)
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl")
  await expect(page.locator("html")).toHaveAttribute("lang", "ar")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("المشاريع")
  await page.getByTestId("locale-switch").click()
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr")
})

test("projects filter by category and keep it in the URL", async ({ page }) => {
  await page.goto("/en/projects")
  await expect(page.getByTestId("project-card")).toHaveCount(6)
  await page.getByTestId("filter-hospitality").click()
  await expect(page).toHaveURL(/type=hospitality/)
  await expect(page.getByTestId("project-card")).toHaveCount(3)
  await page.getByTestId("filter-commercial").click()
  await expect(page.getByTestId("project-card")).toHaveCount(1)
})

test("project page: before/after slider, palette and gallery lightbox", async ({ page }) => {
  await page.goto("/en/projects/palm-jumeirah-villa")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Palm Jumeirah Villa")
  const slider = page.getByTestId("before-after")
  await expect(slider).toBeVisible()
  const handle = slider.getByRole("slider")
  await handle.focus()
  const before = await handle.getAttribute("aria-valuenow")
  await page.keyboard.press("ArrowLeft")
  await page.keyboard.press("ArrowLeft")
  await expect(handle).not.toHaveAttribute("aria-valuenow", before!)
  await expect(page.getByTestId("palette").locator("li")).toHaveCount(5)
  await page.getByTestId("gallery-open").first().click()
  await expect(page.locator(".yarl__container")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.locator(".yarl__container")).toHaveCount(0)
})

test("enquiries API validates and answers in demo mode without keys", async ({ request }) => {
  expect((await request.post("/api/enquiries", { data: { ref: "nope" } })).status()).toBe(422)
  const ok = await request.post("/api/enquiries", {
    data: { ref: "AN-TEST", locale: "en", space: "villa", region: "dubai", unit: "m2", size: "m", budget: "d2", timeline: "q", name: "Test", email: "test@example.com", phone: "+971 50 000 0000", message: "", whatsapp: true, photoCount: 0 },
  })
  expect(ok.ok()).toBeTruthy()
  expect(["demo", "live"]).toContain((await ok.json()).mode)
})
