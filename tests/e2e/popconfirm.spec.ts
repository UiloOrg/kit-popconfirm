import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('popconfirm：打开与确认', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.getByRole('button', { name: '清空回收站' }).click();
  await expect(page.locator('.u-popconfirm')).toBeVisible();
  await captureStep(page, testInfo, '02-open');

  await page.locator('[data-popconfirm-confirm]').click();
  await expect(page.locator('.u-popconfirm')).toHaveCount(0);
  await captureStep(page, testInfo, '03-confirmed');

  await page.getByRole('button', { name: '清空回收站' }).click();
  await expect(page.locator('.u-popconfirm')).toBeVisible();
  await captureStep(page, testInfo, '04-reopen');

  expect(errors).toEqual([]);
});
