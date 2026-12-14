const { spawnSync } = require('node:child_process');

const playwrightCli = require.resolve('@playwright/test/cli');
const result = spawnSync(
  process.execPath,
  [playwrightCli, 'test', ...process.argv.slice(2)],
  { stdio: 'inherit', env: process.env },
);

if (result.error) {
  console.error('Unable to start Playwright:', result.error.message);
  process.exitCode = 1;
} else {
  process.exitCode = result.status ?? 1;
}
