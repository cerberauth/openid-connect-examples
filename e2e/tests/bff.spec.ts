import { test, expect } from '@playwright/test'

// Backend For Frontend examples only: the API is called without any token in the browser.
test('calls the API without exposing tokens', async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== 'react-spa-baffao')

  await page.goto('/')
  await page.getByTestId('login-button').click()
  await page.getByTestId('api-button').click()

  // The UserInfo endpoint only returns the email when Baffao sends a valid access token.
  await expect(page.getByTestId('api-response')).toContainText('alice@example.com')

  const cookies = await context.cookies()
  expect(cookies.find((cookie) => cookie.name === 'baffao-session')?.httpOnly).toBe(true)
  expect(await page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length])).toEqual(['', 0, 0])
})
