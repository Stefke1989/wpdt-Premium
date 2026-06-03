import dotenv from 'dotenv';
import { defineConfig } from '@playwright/test';

dotenv.config();

export default defineConfig({
  globalSetup: './tests/globalSetup.js',
  timeout: 45000, // fail a single test sooner
  expect: {
    timeout: 7000,
  },
  retries: 0,
  reporter: [['html', { open: 'on-failure' }]],
  use: {
    headless: true, // покреће без GUI (стави false ако хоћеш да видиш шта ради)
    actionTimeout: 10000, // limit each click/fill/etc.
    navigationTimeout: 15000, // faster fail for stuck navigations
    video: 'retain-on-failure',
  },
});
