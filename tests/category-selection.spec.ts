import { test, expect } from '@playwright/test'

test('category list shows three categories and links work for study', async ({ page }) => {
  await page.goto('/select/study')

  await expect(page.getByRole('heading', { name: 'Select a Category' })).toBeVisible()

  const animals = page.getByRole('button', { name: 'Animals' })
  const food = page.getByRole('button', { name: 'Food' })
  const verbs = page.getByRole('button', { name: 'Verbs' })
  await expect(animals).toBeVisible()
  await expect(food).toBeVisible()
  await expect(verbs).toBeVisible()

  await animals.click()
  await expect(page.getByRole('heading', { name: /Study: animals/i })).toBeVisible()
})
