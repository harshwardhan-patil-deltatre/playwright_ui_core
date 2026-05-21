import { defineConfig, devices } from "@playwright/test";
import { getEnv } from "../../shared/config/env";
import { getBaseUrl } from "../../shared/config/urls";

const env = getEnv();
const baseURL = getBaseUrl(env);

export default defineConfig({
    testDir: "./tests",
    timeout: 60000,
    expect: { timeout: 30000 },
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: [
        ['list'],
        ['html', { open: 'never', outputFolder: '../../playwright-report/la/playwright-report' }],
        ['json', { outputFile: '../../playwright-report/la/playwright-report/test-results.json' }],
        ['junit', { outputFile: '../../playwright-report/la/playwright-report/test-results.xml' }]
    ],
    use:{
        baseURL,
        actionTimeout: 30000,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        headless: false,
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
    ]
});