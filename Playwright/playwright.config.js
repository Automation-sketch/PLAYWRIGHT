// @ts-nocheck
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';
import { channel } from 'diagnostics_channel';
import { on } from 'events';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const configuration = ({
  testDir: './tests', 
  timeout: 30*1000,
  expect:{
    timeout:50*1000,
  },
  reporter: 'html',

  projects :[
    {
      name: 'Edge',
      use:{
        browserName: 'chromium',
        channel: 'msedge',
        Headless :true,
        screenshot: 'on',
        trace: 'on',
      },
    },
  ]

});



module.exports = {
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
};

module.exports=configuration;


