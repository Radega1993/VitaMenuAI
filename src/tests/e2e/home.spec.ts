import { test, expect } from '@playwright/test'

test('home page loads correctly', async ({ page }) => {
    await page.goto('/')

    // Check that the page loads
    await expect(page).toHaveTitle(/VitaMenuAI/)

    // Check that the main heading is present
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Planes Nutricionales')

    // Check that the CTA button is present
    await expect(page.getByRole('link', { name: /Comenzar Gratis/ })).toBeVisible()
})

test('navigation works', async ({ page }) => {
    await page.goto('/')

    // Check that sign in link is present
    await expect(page.getByRole('link', { name: /Iniciar sesión/ })).toBeVisible()

    // Check that sign up link is present
    await expect(page.getByRole('link', { name: /Registrarse/ })).toBeVisible()
}) 