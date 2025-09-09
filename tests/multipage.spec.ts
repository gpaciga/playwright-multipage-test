import { test, expect, type Page } from '@playwright/test';

let pageAlice: Page;
let pageBob: Page;

test.beforeAll(async ({ browser }) => {
  pageAlice = await browser.newContext().then(ctx => ctx.newPage());
  pageBob = await browser.newContext().then(ctx => ctx.newPage());
});

test('Alice, Bob, and Charlie do stuff', async ({page: pageCharlie}) => {
  await pageAlice.goto('https://example.com');
  await pageBob.goto('https://example.com');
  await pageCharlie.goto('https://example.com');

  expect(true).toBe(false);
});

test.afterAll(async () => {
  await pageAlice.close();
  await pageBob.close();
});
