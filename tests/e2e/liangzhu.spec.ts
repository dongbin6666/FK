import { test, expect } from '@playwright/test'

test('良渚玉璧：直达、三维观察、记录与案卷', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))

  await page.goto('/?case=liangzhu#home')
  await expect(page.getByRole('heading', { name: '良渚玉璧' }).first()).toBeVisible()

  await page.goto('/?case=liangzhu#lab')
  await expect(page.getByTestId('liangzhu-3d').or(page.getByTestId('liangzhu-photo')).first()).toBeVisible()
  await expect(page.locator('.lz-zone')).toHaveCount(8)

  await page.locator('.lz-zone').nth(2).click()
  await page.locator('.lz-field textarea').first().fill('上节刻有两只圆眼与獠牙')
  await page.locator('.lz-field textarea').nth(1).fill('可能是沟通天地的神徽')
  await page.getByRole('button', { name: /保存记录/ }).click()

  await page.goto('/?case=liangzhu#archive')
  await expect(page.getByText('上节刻有两只圆眼与獠牙')).toBeVisible()

  expect(errors).toEqual([])
})

test('首页出现第四探方且标签不为 undefined', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('第四探方', { exact: false })).toBeVisible()
  await expect(page.getByText('undefined', { exact: false })).toHaveCount(0)
})