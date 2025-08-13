import { test, expect } from '@playwright/test'

test.describe('Home and navigation', () => {
  test('home shows three buttons and they navigate', async ({ page }) => {
    await page.goto('/')

    const study = page.getByRole('button', { name: 'Study Mode' })
    const quiz = page.getByRole('button', { name: 'Quiz Mode' })
    const stats = page.getByRole('button', { name: 'Stats Page' })

    await expect(study).toBeVisible()
    await expect(quiz).toBeVisible()
    await expect(stats).toBeVisible()

    await study.click()
    await expect(page.getByRole('heading', { name: 'Select a Category' })).toBeVisible()
    await page.goBack()

    await quiz.click()
    await expect(page.getByRole('heading', { name: 'Select a Category' })).toBeVisible()
    await page.goBack()

    await stats.click()
    await expect(page.getByRole('heading', { name: 'Statistics' })).toBeVisible()
  })
})
