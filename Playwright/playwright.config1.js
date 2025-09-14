// @ts-nocheck
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';
import { channel } from 'diagnostics_channel';
import { on } from 'events';
import { permission } from 'process';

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
  retries : 1,
  reporter: 'html',
  Workers: 1,

  projects :[
    {
      name: 'Edge',
      use:{
        browserName: 'chromium',
        channel: 'msedge',
        headless :true,
        screenshot: 'only-on-failure',
        // trace: 'on',
        ignorehttpsErros: true,
        permission:['geolocation'],
        // video: 'retain-on-failure',
        
        // viewport: {width:1220, height:1220}
        // ...devices[''],
        
        },
    },
    {
      name: 'firefox',
      use:{
        browserName: 'firefox',
        channel: 'firefox',
        headless :true,
        screenshot: 'off',
        trace: 'on',
      },




    },
  ]

});



module.exports = {
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
};

module.exports=configuration;


