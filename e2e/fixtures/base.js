const base = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const test = base.test.extend({});

function getDateStamp() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

test.afterEach(async ({ page }, testInfo) => {
    const passed = testInfo.status === testInfo.expectedStatus;
    const outcome = passed ? 'PASSED' : 'FAILED';

    const screenshotsDir = path.join(__dirname, '..', '..', 'screenshots');
    fs.mkdirSync(screenshotsDir, { recursive: true });

    const dateStamp = getDateStamp();
    const timeStamp = new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
    const safeTitle = testInfo.title.replace(/[^a-z0-9]/gi, '_');
    const screenshotName = `${safeTitle}_${outcome}_${dateStamp}_${timeStamp}.png`;
    const screenshotPath = path.join(screenshotsDir, screenshotName);

    try {
        await page.screenshot({ path: screenshotPath, fullPage: true });
        await testInfo.attach('screenshot', { path: screenshotPath, contentType: 'image/png' });
    } catch (err) {
        console.error(`Could not capture screenshot for "${testInfo.title}": ${err.message}`);
    }

    const logPath = path.join(screenshotsDir, 'log.txt');
    const rawMessage = testInfo.error ? testInfo.error.message : 'None';
    const errorMessage = rawMessage.replace(/\x1b\[[0-9;]*m/g, '');
    const logLine = `[${new Date().toISOString()}] ${outcome}: "${testInfo.title}" | Status: ${testInfo.status} | Screenshot: ${screenshotName} | Error: ${errorMessage}\n`;
    fs.appendFileSync(logPath, logLine);

    console.log(`Test ${outcome.toLowerCase()}: "${testInfo.title}" - screenshot saved at ${screenshotPath}`);
});

module.exports = { test, expect: base.expect };
