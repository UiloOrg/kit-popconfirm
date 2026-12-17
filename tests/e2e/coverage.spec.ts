import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('popconfirm：无焦点触发器、取消与键盘关闭', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-popconfirm');
  await expect(scope).toBeVisible();
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-popconfirm',
    kind: 'focus',
  });

  const plain = scope.locator('#coverage-popconfirm-plain');
  await plain.locator('.coverage-popconfirm-plain-trigger').click();
  const panel = page.locator('.u-popconfirm');
  await expect(panel).toHaveCount(1);
  await expect(panel).toBeVisible();
  await captureStep(page, testInfo, '02-plain-open', {
    selector: '.u-popconfirm',
    kind: 'focus',
  });
  await panel.locator('[data-popconfirm-confirm]').click();
  await expect(panel).toHaveCount(0);
  await expect(scope.locator('#coverage-popconfirm-plain-log')).toHaveText('确认=1｜取消=0');
  await captureStep(page, testInfo, '03-plain-confirmed', {
    selector: '#coverage-popconfirm-plain-log',
    kind: 'after',
  });

  const standard = scope.locator('#coverage-popconfirm-standard');
  const standardTrigger = standard.getByRole('button', { name: '标准触发', exact: true });
  await standardTrigger.click();
  await expect(panel).toHaveCount(1);
  const confirmButton = panel.locator('[data-popconfirm-confirm]');
  await expect(confirmButton).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(panel).toHaveCount(1);
  await panel.locator('[data-popconfirm-cancel]').click();
  await expect(panel).toHaveCount(0);
  await expect(scope.locator('#coverage-popconfirm-standard-log')).toHaveText('确认=0｜取消=1');

  await standardTrigger.click();
  await expect(panel).toHaveCount(1);
  await expect(confirmButton).toBeFocused();
  await captureStep(page, testInfo, '04-standard-open', {
    selector: '.u-popconfirm',
    kind: 'focus',
  });
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(scope.locator('#coverage-popconfirm-standard-log')).toHaveText('确认=0｜取消=1');
  await captureStep(page, testInfo, '05-standard-closed', {
    selector: '#coverage-popconfirm-standard-log',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
