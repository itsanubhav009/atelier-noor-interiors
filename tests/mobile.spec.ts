import { expect, test } from "@playwright/test"

// 1x1 PNG
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==", "base64")

test("consultation: six steps with a photo, then it shows in admin", async ({ page }) => {
  await page.goto("/en/consultation")
  await page.getByTestId("space-villa").click()
  await page.getByTestId("consult-next").click()
  await page.getByTestId("region-dubai").click()
  await page.getByTestId("size-l").click()
  await page.getByTestId("consult-next").click()
  await page.getByTestId("budget-d3").click()
  await page.getByTestId("consult-next").click()
  await page.getByTestId("timeline-q").click()
  await page.getByTestId("consult-next").click()
  await page.getByTestId("photo-input").setInputFiles({ name: "room.png", mimeType: "image/png", buffer: PNG })
  await expect(page.getByRole("button", { name: "Remove photo 1" })).toBeVisible()
  await page.getByTestId("consult-next").click()
  await page.getByLabel("Your name").fill("Layla Testwell")
  await page.getByLabel("Email").fill("layla@example.com")
  await page.getByLabel("Phone").fill("+971 50 123 4567")
  await page.getByTestId("consult-submit").click()
  await expect(page.getByTestId("consult-success")).toContainText("Thank you, Layla")
  await page.goto("/en/admin")
  await expect(page.getByTestId("enquiry-list")).toContainText("Layla Testwell")
})

test("required choices block the next step", async ({ page }) => {
  await page.goto("/ar/consultation")
  await expect(page.getByTestId("consult-next")).toHaveAttribute("aria-disabled", "true")
  await page.getByTestId("space-office").click()
  await expect(page.getByTestId("consult-next")).toHaveAttribute("aria-disabled", "false")
  await page.getByTestId("consult-next").click()
  await expect(page.getByRole("heading", { level: 2 })).toHaveText("ما حجمها؟")
})

test("no horizontal scroll at 390px in either language", async ({ page }) => {
  for (const l of ["en", "ar"]) {
    for (const p of ["", "/projects", "/projects/al-seef-hotel-lounge", "/services", "/studio", "/consultation", "/contact", "/admin"]) {
      await page.goto(`/${l}${p}`)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `/${l}${p}`).toBeLessThanOrEqual(0)
    }
  }
})
