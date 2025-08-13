import { test, expect } from '@playwright/test'

test.describe('study flow', () => {
  test('flip shows buttons; clicking advances cards', async ({ page }) => {
    await page.goto('/study/animals')

    // Shows Spanish by default
    const card = page.locator('text=el gato')
    await expect(card).toBeVisible()

    // Click to flip; expect English and buttons
    await page.click('text=el gato')
    await expect(page.locator('text=the cat')).toBeVisible()
    const rightBtn = page.getByRole('button', { name: /I got it right/i })
    const wrongBtn = page.getByRole('button', { name: /I got it wrong/i })
    await expect(rightBtn).toBeVisible()
    await expect(wrongBtn).toBeVisible()

    // Click a button should advance to next card (el perro)
    await rightBtn.click()
    await expect(page.locator('text=el perro')).toBeVisible()

    // Flip and mark wrong; should advance to next (el pájaro)
    await page.click('text=el perro')
    await wrongBtn.click()
    await expect(page.locator('text=el pájaro')).toBeVisible()
  })
})
